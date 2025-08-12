// Theme Loader - Dynamic theme loading and switching utility

import type { ThemeConfig } from './theme-types';

// Available themes
export const AVAILABLE_THEMES = {
  'beauty-salon': () => import('./beauty-salon/theme.config'),
  // Future themes can be added here
  // 'restaurant': () => import('./restaurant/theme.config'),
  // 'fitness': () => import('./fitness/theme.config'),
  // 'law-firm': () => import('./law-firm/theme.config'),
} as const;

export type ThemeId = keyof typeof AVAILABLE_THEMES;

// Theme registry for runtime access
class ThemeRegistry {
  private loadedThemes: Map<string, ThemeConfig> = new Map();
  private activeTheme: string | null = null;

  /**
   * Load a theme configuration
   */
  async loadTheme(themeId: ThemeId): Promise<ThemeConfig> {
    if (this.loadedThemes.has(themeId)) {
      return this.loadedThemes.get(themeId)!;
    }

    try {
      const themeLoader = AVAILABLE_THEMES[themeId];
      const themeModule = await themeLoader();
      
      // Get the default export or the theme config
      const themeConfig = themeModule.default || themeModule.beautyThemeConfig;
      
      if (!themeConfig) {
        throw new Error(`Theme configuration not found for theme: ${themeId}`);
      }

      this.loadedThemes.set(themeId, themeConfig);
      return themeConfig;
    } catch (error) {
      throw new Error(`Failed to load theme ${themeId}: ${error.message}`);
    }
  }

  /**
   * Set active theme
   */
  setActiveTheme(themeId: ThemeId) {
    this.activeTheme = themeId;
  }

  /**
   * Get active theme
   */
  getActiveTheme(): string | null {
    return this.activeTheme;
  }

  /**
   * Get theme by ID
   */
  getTheme(themeId: string): ThemeConfig | null {
    return this.loadedThemes.get(themeId) || null;
  }

  /**
   * List all loaded themes
   */
  getLoadedThemes(): string[] {
    return Array.from(this.loadedThemes.keys());
  }

  /**
   * Check if theme is loaded
   */
  isThemeLoaded(themeId: string): boolean {
    return this.loadedThemes.has(themeId);
  }
}

// Global theme registry instance
export const themeRegistry = new ThemeRegistry();

// Theme utility functions
export const ThemeUtils = {
  /**
   * Apply theme colors to CSS custom properties
   */
  applyThemeColors(themeConfig: ThemeConfig, element: HTMLElement = document.documentElement) {
    const { colors } = themeConfig;
    
    // Apply primary colors
    Object.entries(colors.primary).forEach(([shade, color]) => {
      element.style.setProperty(`--theme-primary-${shade}`, color);
    });
    
    // Apply secondary colors
    Object.entries(colors.secondary).forEach(([shade, color]) => {
      element.style.setProperty(`--theme-secondary-${shade}`, color);
    });
    
    // Apply accent colors
    Object.entries(colors.accent).forEach(([shade, color]) => {
      element.style.setProperty(`--theme-accent-${shade}`, color);
    });
  },

  /**
   * Apply theme typography
   */
  applyThemeTypography(themeConfig: ThemeConfig, element: HTMLElement = document.documentElement) {
    const { typography } = themeConfig;
    
    element.style.setProperty('--theme-font-heading', typography.headingFont);
    element.style.setProperty('--theme-font-body', typography.bodyFont);
    element.style.setProperty('--theme-font-accent', typography.accentFont);
  },

  /**
   * Load and inject theme CSS
   */
  async loadThemeCSS(themeId: ThemeId): Promise<void> {
    const existingLink = document.querySelector(`link[data-theme="${themeId}"]`);
    if (existingLink) {
      return; // Already loaded
    }

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/themes/${themeId}/styles/${themeId}-theme.css`;
    link.setAttribute('data-theme', themeId);
    
    return new Promise((resolve, reject) => {
      link.onload = () => resolve();
      link.onerror = () => reject(new Error(`Failed to load CSS for theme: ${themeId}`));
      document.head.appendChild(link);
    });
  },

  /**
   * Remove theme CSS
   */
  removeThemeCSS(themeId: string): void {
    const link = document.querySelector(`link[data-theme="${themeId}"]`);
    if (link) {
      link.remove();
    }
  },

  /**
   * Switch to a different theme
   */
  async switchTheme(newThemeId: ThemeId, removeOld: boolean = true): Promise<ThemeConfig> {
    // Remove old theme CSS if requested
    if (removeOld && themeRegistry.getActiveTheme()) {
      this.removeThemeCSS(themeRegistry.getActiveTheme()!);
    }

    // Load new theme
    const themeConfig = await themeRegistry.loadTheme(newThemeId);
    
    // Load theme CSS
    await this.loadThemeCSS(newThemeId);
    
    // Apply theme styles
    this.applyThemeColors(themeConfig);
    this.applyThemeTypography(themeConfig);
    
    // Set as active
    themeRegistry.setActiveTheme(newThemeId);
    
    // Update body class
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${newThemeId}`);
    
    return themeConfig;
  },

  /**
   * Get theme component by name
   */
  getThemeComponent(themeConfig: ThemeConfig, componentName: keyof ThemeConfig['components']): string {
    return themeConfig.components[componentName];
  },

  /**
   * Check if theme supports feature
   */
  themeSupportsFeature(themeConfig: ThemeConfig, feature: string): boolean {
    return themeConfig.settings[feature] === true;
  },

  /**
   * Get theme setting value
   */
  getThemeSetting(themeConfig: ThemeConfig, setting: string, defaultValue: any = null): any {
    return themeConfig.settings[setting] ?? defaultValue;
  }
};

// Theme preloader for critical themes
export class ThemePreloader {
  private preloadedThemes: Set<ThemeId> = new Set();

  /**
   * Preload theme assets
   */
  async preloadTheme(themeId: ThemeId): Promise<void> {
    if (this.preloadedThemes.has(themeId)) {
      return;
    }

    try {
      // Preload theme config
      await themeRegistry.loadTheme(themeId);
      
      // Preload CSS (create link but don't attach)
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = `/themes/${themeId}/styles/${themeId}-theme.css`;
      document.head.appendChild(link);
      
      this.preloadedThemes.add(themeId);
    } catch (error) {
      console.warn(`Failed to preload theme ${themeId}:`, error);
    }
  }

  /**
   * Preload multiple themes
   */
  async preloadThemes(themeIds: ThemeId[]): Promise<void> {
    await Promise.all(themeIds.map(id => this.preloadTheme(id)));
  }

  /**
   * Get preloaded themes
   */
  getPreloadedThemes(): ThemeId[] {
    return Array.from(this.preloadedThemes);
  }
}

// Global theme preloader
export const themePreloader = new ThemePreloader();

// Admin dashboard integration helpers
export const AdminIntegration = {
  /**
   * Get theme list for admin dashboard
   */
  async getAvailableThemesForAdmin() {
    const themes = Object.keys(AVAILABLE_THEMES) as ThemeId[];
    const themeInfos = await Promise.all(
      themes.map(async (themeId) => {
        try {
          const config = await themeRegistry.loadTheme(themeId);
          return {
            id: themeId,
            name: config.name,
            category: config.category,
            description: config.description,
            version: config.version,
            author: config.author,
            previewUrl: `/themes/${themeId}/pages/index.astro`,
            configurable: true,
            installed: true
          };
        } catch (error) {
          return {
            id: themeId,
            name: themeId,
            category: 'Unknown',
            description: 'Failed to load theme information',
            version: '1.0.0',
            author: 'Unknown',
            previewUrl: null,
            configurable: false,
            installed: false,
            error: error.message
          };
        }
      })
    );
    
    return themeInfos;
  },

  /**
   * Validate theme compatibility
   */
  async validateThemeCompatibility(themeId: ThemeId): Promise<{
    compatible: boolean;
    issues: string[];
    warnings: string[];
  }> {
    try {
      const config = await themeRegistry.loadTheme(themeId);
      const issues: string[] = [];
      const warnings: string[] = [];

      // Check required dependencies
      if (config.dependencies && config.dependencies.length > 0) {
        // This would check against installed packages in a real implementation
        warnings.push('Theme has dependencies that should be verified');
      }

      // Check for required integrations
      if (config.integrations) {
        Object.entries(config.integrations).forEach(([integration, options]) => {
          if (!options.default) {
            issues.push(`Integration ${integration} requires configuration`);
          }
        });
      }

      return {
        compatible: issues.length === 0,
        issues,
        warnings
      };
    } catch (error) {
      return {
        compatible: false,
        issues: [`Failed to load theme: ${error.message}`],
        warnings: []
      };
    }
  }
};

// Export default instance for easy importing
export default {
  registry: themeRegistry,
  utils: ThemeUtils,
  preloader: themePreloader,
  admin: AdminIntegration,
  AVAILABLE_THEMES
};