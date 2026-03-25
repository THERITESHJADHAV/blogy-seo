/**
 * Multi-Platform Export Adapter
 * Converts blog content for Medium, LinkedIn, WordPress, Dev.to, and Hashnode
 */

function adaptForPlatform(blog, platform) {
  const { title, content, meta_description, keywordsData } = blog;
  const keyword = keywordsData?.primary || '';

  const adapters = {
    medium: () => ({
      platform: 'Medium',
      format: 'markdown',
      content: `# ${title}\n\n${meta_description}\n\n---\n\n${content}\n\n---\n\n*Originally published on [Blogy](https://blogy.ai). Follow us for more AI-powered content insights.*\n\n**Tags:** ${[keyword, ...((keywordsData?.secondary || []).slice(0, 4))].join(', ')}`,
      settings: {
        tags: [keyword, 'SEO', 'AI', 'Content Marketing', 'Blogging'].slice(0, 5),
        canonicalUrl: `https://blogy.ai/blog/${title.toLowerCase().replace(/\s+/g, '-')}`,
        publishStatus: 'draft'
      },
      instructions: [
        'Go to medium.com/new-story',
        'Paste the content in the editor',
        'Add tags from the settings above',
        'Set canonical URL to your original blog post',
        'Preview and publish'
      ]
    }),

    linkedin: () => {
      // LinkedIn articles have limited formatting
      const stripped = content
        .replace(/^#{1,6}\s/gm, '**')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .substring(0, 3000);

      return {
        platform: 'LinkedIn',
        format: 'text',
        content: `${title}\n\n${stripped}\n\n---\n\n🚀 Want to automate your blog & SEO? Try Blogy - India's #1 AI Blog Platform\n\n#${keyword.replace(/\s+/g, '')} #SEO #ContentMarketing #AI #DigitalMarketing`,
        settings: {
          visibility: 'public',
          allowComments: true,
          hashtags: [`#${keyword.replace(/\s+/g, '')}`, '#SEO', '#ContentMarketing', '#AI', '#DigitalMarketing']
        },
        instructions: [
          'Go to LinkedIn > Write Article',
          'Paste the title and content',
          'Add a cover image (recommended: 1200x627px)',
          'Add hashtags from settings',
          'Publish as an article (not a post)'
        ]
      };
    },

    wordpress: () => ({
      platform: 'WordPress',
      format: 'html',
      content: convertMarkdownToHTML(content),
      settings: {
        slug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        categories: ['Blog', 'SEO', 'AI Content'],
        tags: [keyword, ...((keywordsData?.secondary || []).slice(0, 5))],
        status: 'draft',
        seo: {
          metaTitle: blog.meta_title || title,
          metaDescription: meta_description,
          focusKeyword: keyword
        }
      },
      instructions: [
        'Go to WordPress Admin > Posts > Add New',
        'Paste the HTML content in the editor (switch to Code editor)',
        'Set the slug, categories, and tags from settings',
        'Configure Yoast/RankMath with the SEO settings provided',
        'Add featured image and publish'
      ]
    }),

    devto: () => ({
      platform: 'Dev.to',
      format: 'markdown',
      content: `---\ntitle: ${title}\npublished: false\ndescription: ${meta_description}\ntags: ${[keyword.replace(/\s+/g, '').toLowerCase(), 'seo', 'ai', 'webdev'].slice(0, 4).join(', ')}\ncanonical_url: https://blogy.ai/blog/${title.toLowerCase().replace(/\s+/g, '-')}\n---\n\n${content}\n\n---\n\n*Built with [Blogy](https://blogy.ai) - AI-powered SEO blog generator*`,
      settings: {
        series: 'AI & SEO',
        tags: [keyword.replace(/\s+/g, '').toLowerCase(), 'seo', 'ai', 'webdev'],
        coverImage: 'Add a 1000x420 cover image'
      },
      instructions: [
        'Go to dev.to/new',
        'Paste the full content including frontmatter',
        'Add a cover image (1000x420px recommended)',
        'Preview the post',
        'Set published: true when ready'
      ]
    }),

    hashnode: () => ({
      platform: 'Hashnode',
      format: 'markdown',
      content: `# ${title}\n\n${content}\n\n---\n\n*Powered by [Blogy](https://blogy.ai) - India's most affordable AI blog generator*`,
      settings: {
        slug: title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        tags: [keyword, 'SEO', 'AI', 'Blog Automation', 'Content Marketing'].map(t => ({ name: t })),
        canonical: `https://blogy.ai/blog/${title.toLowerCase().replace(/\s+/g, '-')}`,
        enableTableOfContents: true,
        isRepublished: true
      },
      instructions: [
        'Go to Hashnode > New Post',
        'Paste the markdown content',
        'Set slug and tags from settings',
        'Add canonical URL from settings',
        'Enable Table of Contents',
        'Preview and publish'
      ]
    })
  };

  const adapter = adapters[platform.toLowerCase()];
  if (!adapter) {
    return { error: `Unsupported platform: ${platform}. Supported: medium, linkedin, wordpress, devto, hashnode` };
  }

  return adapter();
}

function convertMarkdownToHTML(markdown) {
  return markdown
    .replace(/^#### (.*$)/gm, '<h4>$1</h4>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^[-*]\s(.*)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/^\d+\.\s(.*)$/gm, '<li>$1</li>')
    .replace(/^---$/gm, '<hr>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(.+)$/gm, (match) => {
      if (match.startsWith('<')) return match;
      return match;
    });
}

module.exports = { adaptForPlatform };
