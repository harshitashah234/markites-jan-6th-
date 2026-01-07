# AWS Migration Guide - From Vercel to AWS Amplify

This guide covers migrating your Markites website from Vercel to AWS.

## Option 1: AWS Amplify (Recommended - Easiest)

AWS Amplify is the closest alternative to Vercel and handles both static hosting and serverless functions.

### Step 1: Install Amplify CLI

```bash
npm install -g @aws-amplify/cli
amplify configure
```

### Step 2: Deploy to Amplify Hosting

#### Via AWS Console (Easiest):

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **"Host web app"**
3. Connect your Git repository (GitHub, GitLab, Bitbucket, or CodeCommit)
4. Select your branch
5. Amplify will auto-detect the `amplify.yml` build settings
6. Click **Deploy**

#### Via Amplify CLI:

```bash
amplify init
amplify add hosting
amplify publish
```

### Step 3: Configure Rewrites/Redirects

In the Amplify Console:

1. Go to your app → **Rewrites and redirects**
2. Add these rules (in order):

| Source Pattern | Target Address | Type |
|----------------|----------------|------|
| `/business-profile/<*>` | `/business-profile.html` | 200 (Rewrite) |
| `/<*>` | `/index.html` | 404-200 |

### Step 4: Set Up Lambda Functions for API

Since your API functions are simple proxies, you have two options:

#### Option A: Call AWS API Directly (Simplest)

Update your frontend JavaScript to call the AWS API directly:
- `https://0n9knrzgrd.execute-api.us-east-1.amazonaws.com/dev/api/businesses`

This eliminates the need for the proxy functions entirely!

#### Option B: Deploy Lambda Functions

1. Go to AWS Lambda Console
2. Create two functions:
   - `markites-api-businesses` (use code from `amplify/functions/api-businesses/index.mjs`)
   - `markites-api-business-kiteId` (use code from `amplify/functions/api-business-kiteId/index.mjs`)
3. Enable Function URL for each
4. Update Amplify rewrites to point to these URLs

### Step 5: Configure Custom Headers

In Amplify Console → Custom headers:

```yaml
customHeaders:
  - pattern: '/.well-known/apple-app-site-association'
    headers:
      - key: Content-Type
        value: application/json
```

### Step 6: Custom Domain

1. Go to Amplify Console → Domain management
2. Add your domain
3. Amplify will automatically provision SSL certificates

---

## Option 2: S3 + CloudFront (More Control)

For more granular control over caching and configuration.

### Step 1: Create S3 Bucket

```bash
aws s3 mb s3://markites-website --region us-east-1
```

### Step 2: Upload Static Files

```bash
aws s3 sync . s3://markites-website \
  --exclude ".git/*" \
  --exclude "node_modules/*" \
  --exclude "api/*" \
  --exclude "amplify/*" \
  --exclude "*.md" \
  --exclude "*.sql" \
  --exclude "vercel.json" \
  --exclude "amplify.yml"
```

### Step 3: Create CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name markites-website.s3.amazonaws.com \
  --default-root-object index.html
```

### Step 4: Configure CloudFront for SPA-style Routing

Create a CloudFront Function or Lambda@Edge for URL rewrites.

---

## Files Created for AWS Migration

| File | Purpose |
|------|---------|
| `amplify.yml` | Amplify build configuration |
| `amplify/functions/api-businesses/index.mjs` | Lambda function for /api/businesses |
| `amplify/functions/api-business-kiteId/index.mjs` | Lambda function for /api/business/:kiteId |
| `amplify-rewrites.json` | Rewrite rules reference |

---

## Environment Variables

If you need to set environment variables in Amplify:

1. Go to Amplify Console → App settings → Environment variables
2. Add any required variables

---

## Removing Vercel

After successful AWS deployment:

1. Delete or rename `vercel.json` (kept for reference)
2. Remove Vercel deployment from Vercel dashboard
3. Update DNS to point to AWS

---

## Quick Comparison

| Feature | Vercel | AWS Amplify |
|---------|--------|-------------|
| Static Hosting | ✅ | ✅ |
| Serverless Functions | ✅ | ✅ (via Lambda) |
| Custom Domain | ✅ | ✅ |
| SSL | ✅ Auto | ✅ Auto |
| Rewrites | vercel.json | Console/amplify.yml |
| Git Integration | ✅ | ✅ |
| Preview Deployments | ✅ | ✅ |

---

## Need Help?

- [AWS Amplify Docs](https://docs.amplify.aws/)
- [Amplify Hosting Guide](https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html)




