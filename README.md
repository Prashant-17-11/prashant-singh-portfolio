# prashant-singh.dev

[![I build the software people use to run a business. Prashant Singh, Product-minded Frontend Engineer.](src/app/opengraph-image.png)](https://prashant-singh.dev)

The source of my portfolio, live at **[prashant-singh.dev](https://prashant-singh.dev)**.

Most of my work sits behind company logins, so screenshots were never an option. Instead, each project on the site is a **specimen**: a small working rebuild of one real problem, with invented data. You can switch roles, kill the app in the middle of a shift or break the spreadsheet, and see what the product does about it.

## The specimens

| Specimen | The problem it rebuilds | Its rules |
| --- | --- | --- |
| **Phoenix Force** | A field sales app that loses signal, and that the phone sometimes kills | [phoenix/model.ts](src/components/specimens/phoenix/model.ts) |
| **Permissions** | One screen, three people, each seeing only what their job needs | [permissions/model.ts](src/components/specimens/permissions/model.ts) |
| **Dashboards** | Finding the one deal that loses money in a good month | [dashboards/model.ts](src/components/specimens/dashboards/model.ts) |
| **Swa** | A finance app whose database is the user's own Google Sheet | [swa/model.ts](src/components/specimens/swa/model.ts) |

## Three decisions worth reading

**The rules live outside the components.** Each specimen has a `model.ts` that holds what the product would do, with no React in it. In Swa, the scripted demo and the visitor use the same actions, so the demo can't show something the rules don't do. Three of the four models have tests.

**It works before JavaScript arrives.** The server renders the last moment of every specimen, so without JavaScript the page still shows how each demo ends. The headline never waits for a script. With reduced motion, nothing autoplays and Play steps through the moments instead. The logic is in [use-specimen.ts](src/components/specimens/use-specimen.ts).

**The rupee sign has its own font file.** Google's font keeps ₹ in a separate 21 KB file. On a slow phone it arrived late and made the headline paint twice. A 1 KB file with only ₹, preloaded, fixed it.

The reasons, the trade-offs and the ideas I turned down are in [decisions.md](decisions.md). The design system, a drafting table where work is sketched, inked and annotated, is in [DESIGN.md](DESIGN.md).

## Stack

Next.js 16 (App Router), React 19 with the React Compiler, TypeScript and Tailwind CSS 4. The drawing and motion are hand written, with no animation or chart library. Hosted on Vercel.

## Run it

You need Node 22 or later.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm test` | Tests the specimens' rules with Node's own test runner |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Runs ESLint |
| `npm run build` | Makes a production build |

## Where things are

```text
src/app         Pages, metadata, global styles
src/content     The words and data on the site
src/components  Sections, and the specimens under specimens/
src/lib         Drawing and other shared helpers
```

## Contact

[hello@prashant-singh.dev](mailto:hello@prashant-singh.dev) or [LinkedIn](https://www.linkedin.com/in/prashant17-11/).
