# Storefront checkout

A tiny checkout service used to demonstrate [Conforge](https://github.com/drex007/Conforge),
a Jira release-readiness app built on Atlassian Forge.

Pull requests and deployments in this repository are linked to Jira work items by their keys
(for example `SHOP-1`) through GitHub for Jira. Conforge reads them from the Teamwork Graph to
decide whether a Jira release is ready to ship.

## Run the tests

```bash
npm test
```

## Simulate a deployment

Run **Actions → Deploy → Run workflow**. Leave **Simulate a failed deploy** ticked to report a
failed production deployment to Jira, or untick it for a successful one.
