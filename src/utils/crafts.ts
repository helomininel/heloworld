import type { Lang } from '~/i18n/content';

/** Category ids used in craft frontmatter. Add new ones here and in `craftCategories`. */
export const craftCategoryIds = ['crochet', 'clay'] as const;

export type CraftCategory = (typeof craftCategoryIds)[number];

export const craftCategories: Record<Lang, Record<CraftCategory, string>> = {
  en: { crochet: 'Crochet', clay: 'Clay' },
  pt: { crochet: 'Crochê', clay: 'Argila' },
};

export const craftsCopy = {
  en: {
    home: 'Home',
    crafts: 'Crafts',
    backToCrafts: 'Back to Crafts',
    pill: 'Made by Hand',
    title: 'Crafts & DIY',
    intro: 'Crochet patterns, clay pieces and other handmade projects, shared so you can make your own.',
    projects: 'Projects',
    categories: 'Categories',
    searchPlaceholder: 'Search by project or description...',
    all: 'All',
    viewPattern: 'View Pattern',
    viewProject: 'View Project',
    empty: 'No projects found. Try a different search or filter.',
    metaTitle: 'Crafts & DIY',
    metaDescription: 'Crochet patterns, air dry clay pieces and other handmade projects.',
  },
  pt: {
    home: 'Início',
    crafts: 'Artesanato',
    backToCrafts: 'Voltar para Artesanato',
    pill: 'Feito à mão',
    title: 'Arte & Artesanato',
    intro: 'Gráficos de crochê, peças de argila e outros projetos feitos à mão, para você fazer os seus também.',
    projects: 'Projetos',
    categories: 'Categorias',
    searchPlaceholder: 'Pesquisar por projeto ou descrição...',
    all: 'Todos',
    viewPattern: 'Ver gráfico',
    viewProject: 'Ver projeto',
    empty: 'Nenhum projeto encontrado. Tente outra pesquisa ou filtro.',
    metaTitle: 'Arte & Artesanato',
    metaDescription: 'Gráficos de crochê, peças de argila que seca ao ar e outros projetos feitos à mão.',
  },
} as const;
