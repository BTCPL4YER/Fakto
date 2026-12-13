import { CategoryId, TemplateConfig } from '../../types/document';
import { TEMPLATE_CONFIGURATIONS } from './templateConfigurations';

export function getAllTemplates(): TemplateConfig[] {
  return TEMPLATE_CONFIGURATIONS;
}

export function getTemplateBySlug(slug: string): TemplateConfig | undefined {
  return TEMPLATE_CONFIGURATIONS.find((t) => t.slug === slug);
}

export function getFeaturedTemplates(): TemplateConfig[] {
  return TEMPLATE_CONFIGURATIONS.filter((t) => t.featured);
}

export function filterTemplates(
  query: string,
  category: CategoryId | 'Tous'
): TemplateConfig[] {
  const normalizedQuery = query.trim().toLowerCase();
  return TEMPLATE_CONFIGURATIONS.filter((template) => {
    const matchesCategory =
      category === 'Tous' ||
      template.category === category ||
      (template.secondaryCategories && template.secondaryCategories.includes(category));

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      template.name.toLowerCase().includes(normalizedQuery) ||
      template.description.toLowerCase().includes(normalizedQuery) ||
      template.category.toLowerCase().includes(normalizedQuery) ||
      template.shortLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}
