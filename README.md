# Headless PaaS CMS 13 Masterclass: example code

The code for the [Headless PaaS CMS 13 Masterclass](https://www.michalmitas.com/optimizely/cms-13/headless-masterclass), a step-by-step series on building a headless site with Optimizely PaaS CMS 13, Optimizely Graph and a Next.js front end.

Every part of the masterclass that adds code has its own branch here, so you can check out the project exactly as it is at the end of the part you're reading.

## Branches

- **`main`** holds the project as of the latest published part. Once the series is complete, it's the finished project.
- **One branch per hands-on part**, named after the part's number and topic. Each branch starts from the previous one, so it contains everything up to and including that part. To see only what a part changed, compare its branch with the previous one on GitHub.

| Part | Branch | Article |
|---|---|---|
| 3 | [`003-creating-empty-cms-project`](https://github.com/michal-mitas/optimizely-cms-13-paas-headless-masterclass/tree/003-creating-empty-cms-project) | [Creating an empty CMS 13 project](https://www.michalmitas.com/optimizely/cms-13/headless-masterclass/creating-empty-cms-13-project) |
| 4 | [`004-deployment-vercel-dxp`](https://github.com/michal-mitas/optimizely-cms-13-paas-headless-masterclass/tree/004-deployment-vercel-dxp) | [Deploying to Vercel and DXP](https://www.michalmitas.com/optimizely/cms-13/headless-masterclass/deployment-vercel-dxp) |

Parts 1 and 2 have no code. New parts are added to this table as they're published.

## What's inside

```
masterclass-cms/              # Optimizely CMS 13 (.NET 10)
  HeadlessMasterclass.slnx
  HeadlessMasterclass.Web/
masterclass-web/              # Next.js front end with @optimizely/cms-sdk
```

## Running it

Cloning gives you the code, but not the setup that lives outside it: Opti ID and Optimizely Graph for your CMS instance, the database, your keys, and the application and start page in the CMS. Follow [Part 3](https://www.michalmitas.com/optimizely/cms-13/headless-masterclass/creating-empty-cms-13-project) for those steps. In short:

**CMS** (needs the .NET 10 SDK and SQL Server):

1. Create an empty database, for example `HeadlessMasterclass`.
2. In `masterclass-cms/HeadlessMasterclass.Web`, store your connection string, Opti ID dev key and Graph keys with `dotnet user-secrets set` (the seven keys are listed in Part 3).
3. Run `dotnet run` and open `https://localhost:5000/episerver`.

**Front end** (needs Node.js 22.23.4 or later and pnpm):

1. In `masterclass-web`, create a `.env` file with `OPTIMIZELY_GRAPH_SINGLE_KEY=<your-single-key>`.
2. Run `pnpm install`, then `pnpm dev`, and open `https://localhost:3000/`.

No keys, secrets or connection strings are committed to this repository. You need your own Optimizely instance.

## Versions

Built and tested on Optimizely CMS 13.6.0, `@optimizely/cms-sdk` 3.1.0 and Next.js 16.4. If something doesn't work, check your versions against these first.

## License

[MIT](LICENSE). This is a personal project by [Michał Mitas](https://www.michalmitas.com), not an official Optimizely repository.
