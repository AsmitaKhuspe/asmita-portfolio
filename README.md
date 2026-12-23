# अस्मिता, a play in 7 acts

Portfolio of Asmita Khuspe. One day, from 7:00 to 24:00, told as a Marathi natak. Next.js, TypeScript, Tailwind CSS and Motion.

## Run it on your computer

1. Install Node.js 22 or newer from https://nodejs.org
2. In this folder run `npm install`, then `npm run dev`
3. Open http://localhost:3000

## Change the content

The words that change often live in `data/`. You don't need to touch the components.

| To change | Edit |
|---|---|
| Search description, social links, resume | `data/site.ts` |
| Names and times of the acts | `data/acts.ts` |
| Bio at each length, the cast | `data/story.ts` |
| Jobs and education | `data/experience.ts` |
| Skills | `data/skills.ts` |
| 11:11 wishes | `data/wishes.ts` |
| Certifications and awards | `data/wins.ts` |
| Wall calendar pages | `data/calendar.ts` |
| Event photos and headlines | `data/photos.ts` |
| Life advice at the end | `data/advice.ts` |
| Talks, hosting, judging and community | `data/talks.ts` |

Photos go in `public/images/`. To add the resume, put the PDF in `public/` and set `resume` in `data/site.ts`.

## Contact form

Copy `.env.example` to `.env.local` and fill it in. Never commit the real values.

## Credits

Tool logos come from Devicon (MIT) and belong to their owners.
