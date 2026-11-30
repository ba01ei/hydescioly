# Deployment

The site deploys through Vercel from the `ba01ei/hydescioly` GitHub repository.

## Branch previews

Push a branch to GitHub to trigger a preview deployment:

```sh
git push -u origin <branch-name>
```

Vercel creates a branch-specific preview URL, generally in this form:

```text
https://hydescioly-git-<branch-name>-hyde-techs-projects.vercel.app
```

For example, the `team2027` branch preview is [hydescioly-git-team2027-hyde-techs-projects.vercel.app](https://hydescioly-git-team2027-hyde-techs-projects.vercel.app). Vercel may normalize or shorten branch names in URLs; find the exact link in the project's Deployments page or the commit's Vercel status check on GitHub. The branch URL points to the latest successful preview deployment.

## Production

Pushing a commit to `main`, including by merging a pull request into `main`, triggers a production deployment. Once the build succeeds, Vercel deploys it to [scioly.hydeptsa.org](https://scioly.hydeptsa.org).
