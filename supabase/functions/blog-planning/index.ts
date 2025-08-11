Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { businessId, serviceType, location, keywordSeed } = await req.json();

        if (!businessId || !serviceType || !keywordSeed) {
            throw new Error('Business ID, service type, and keyword seed are required');
        }

        // Get environment variables
        const dataforSeoLogin = Deno.env.get('DATAFORSEO_LOGIN');
        const dataforSeoPassword = Deno.env.get('DATAFORSEO_PASSWORD');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

        if (!dataforSeoLogin || !dataforSeoPassword) {
            console.log('DataForSEO credentials not available, using mock data for development');
            // Mock data for development
            const mockSiloStructure = {
                mainTopic: keywordSeed,
                clusters: [
                    {
                        name: `${serviceType} Basics`,
                        keywords: [`${keywordSeed} guide`, `${keywordSeed} tips`, `how to ${keywordSeed}`],
                        priority: 1
                    },
                    {
                        name: `Advanced ${serviceType}`,
                        keywords: [`professional ${keywordSeed}`, `${keywordSeed} expert`, `best ${keywordSeed}`],
                        priority: 2
                    },
                    {
                        name: `Local ${serviceType}`,
                        keywords: [`${keywordSeed} ${location}`, `${location} ${keywordSeed}`, `${keywordSeed} near me`],
                        priority: 1
                    }
                ],
                suggestedTopics: [
                    `Complete Guide to ${keywordSeed} in ${location}`,
                    `Top 10 ${keywordSeed} Tips for Beginners`,
                    `Why Choose Professional ${keywordSeed} Services`,
                    `${keywordSeed} Cost Guide for ${location}`,
                    `Common ${keywordSeed} Mistakes to Avoid`
                ]
            };

            // Save to database
            const siloData = {
                business_id: businessId,
                name: `${serviceType} Content Silo`,
                service_type: serviceType,
                location: location,
                topics: mockSiloStructure.suggestedTopics,
                keyword_clusters: mockSiloStructure.clusters.map(c => c.keywords)
            };

            const insertResponse = await fetch(`${supabaseUrl}/rest/v1/content_silos`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify(siloData)
            });

            if (!insertResponse.ok) {
                const errorText = await insertResponse.text();
                throw new Error(`Database insert failed: ${errorText}`);
            }

            const siloResult = await insertResponse.json();

            return new Response(JSON.stringify({
                data: {
                    silo: siloResult[0],
                    structure: mockSiloStructure,
                    status: 'success'
                }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        // Real DataForSEO API implementation
        const auth = btoa(`${dataforSeoLogin}:${dataforSeoPassword}`);
        
        // Get keyword suggestions
        const keywordPayload = [{
            keyword: keywordSeed,
            location_code: 2840, // USA
            language_code: "en"
        }];

        const keywordResponse = await fetch('https://api.dataforseo.com/v3/dataforseo_labs/google/keyword_suggestions/live', {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${auth}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(keywordPayload)
        });

        if (!keywordResponse.ok) {
            throw new Error('DataForSEO keyword research failed');
        }

        const keywordData = await keywordResponse.json();
        const keywords = keywordData.tasks?.[0]?.result || [];
        
        // Organize keywords into clusters
        const clusters = {
            informational: keywords.filter(k => k.keyword.includes('how') || k.keyword.includes('what') || k.keyword.includes('why')),
            commercial: keywords.filter(k => k.keyword.includes('best') || k.keyword.includes('top') || k.keyword.includes('review')),
            local: keywords.filter(k => k.keyword.includes(location?.toLowerCase()) || k.keyword.includes('near me')),
            transactional: keywords.filter(k => k.keyword.includes('buy') || k.keyword.includes('hire') || k.keyword.includes('contact'))
        };

        const siloStructure = {
            mainTopic: keywordSeed,
            clusters: Object.entries(clusters).map(([type, kws]) => ({
                name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${serviceType}`,
                keywords: kws.slice(0, 10).map(k => k.keyword),
                priority: type === 'local' || type === 'transactional' ? 1 : 2
            })).filter(cluster => cluster.keywords.length > 0),
            suggestedTopics: [
                ...clusters.informational.slice(0, 3).map(k => `Complete Guide: ${k.keyword}`),
                ...clusters.commercial.slice(0, 2).map(k => `Expert Review: ${k.keyword}`),
                ...clusters.local.slice(0, 3).map(k => `Local Service: ${k.keyword}`)
            ]
        };

        // Save silo structure to database
        const siloData = {
            business_id: businessId,
            name: `${serviceType} Content Silo`,
            service_type: serviceType,
            location: location,
            topics: siloStructure.suggestedTopics,
            keyword_clusters: siloStructure.clusters.map(c => c.keywords)
        };

        const insertResponse = await fetch(`${supabaseUrl}/rest/v1/content_silos`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(siloData)
        });

        if (!insertResponse.ok) {
            const errorText = await insertResponse.text();
            throw new Error(`Database insert failed: ${errorText}`);
        }

        const siloResult = await insertResponse.json();

        return new Response(JSON.stringify({
            data: {
                silo: siloResult[0],
                structure: siloStructure,
                keywordCount: keywords.length,
                status: 'success'
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Blog planning error:', error);

        const errorResponse = {
            error: {
                code: 'BLOG_PLANNING_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});