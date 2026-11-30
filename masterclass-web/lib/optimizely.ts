import { config, contentType, initContentTypeRegistry, initDisplayTemplateRegistry } from '@optimizely/cms-sdk';
import { initReactComponentRegistry } from '@optimizely/cms-sdk/react/server';

config({
  apiKey: process.env.OPTIMIZELY_GRAPH_SINGLE_KEY || '',
  graphUrl: process.env.OPTIMIZELY_GRAPH_GATEWAY,
  platform: 'paas',
});

// The SDK only fetches content whose type is registered here. This is a local
// description used to build Graph queries, not a definition pushed to the CMS:
// the type itself is defined in C# on the CMS side. Replaced in Part 5.
const HomePageExperienceContentType = contentType({
  key: 'HomePageExperience',
  displayName: 'Home Page Experience',
  baseType: '_experience',
});

initContentTypeRegistry([HomePageExperienceContentType]);

initReactComponentRegistry({
  resolver: {
    // Map content types to React components here, e.g.:
    // Article,
  },
});

initDisplayTemplateRegistry([]);
