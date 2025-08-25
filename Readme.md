
# AI GitHub PR Reviewer 🤖

Automated Pull Request reviewer using AWS Lambda and Google Gemini AI.

## ✨ Features

- Automatic PR review comments
- AI-powered code analysis
- Serverless & cost-effective
- Multi-repository support
- Secure webhook validation

## 🛠️ Tech Stack

- **AWS Lambda** - Serverless compute
- **Google Gemini** - AI reviews  
- **Node.js** - Runtime
- **GitHub API** - Integration

## 🚀 Quick Setup

### 1. Deploy Lambda
```
# Upload the code to AWS Lambda
# Set timeout to 30+ seconds
```

### 2. Environment Variables
```
GITHUB_TOKEN=your_github_token
GITHUB_WEBHOOK_SECRET=your_webhook_secret  
GEMINI_API_KEY=your_gemini_api_key
```

### 3. GitHub Webhook
- Repository → Settings → Webhooks
- URL: Your Lambda API Gateway endpoint
- Events: Pull requests
- Secret: Same as `GITHUB_WEBHOOK_SECRET`

## 📁 Code Structure

```
├── index.js          # Main Lambda handler
├── package.json      # Dependencies  
└── README.md         # This file
```

## 🔧 How It Works

1. PR opened/updated → Webhook triggered
2. Lambda validates GitHub signature  
3. Gemini AI analyzes PR content
4. Review posted as comment

## 🐛 Troubleshooting

- **500 Error**: Check CloudWatch logs
- **401 Error**: Verify GitHub token permissions
- **No Comments**: Ensure token has write access

## 📊 Stats

- Response time: ~5 seconds
- Cost: ~$0.01 per 1000 reviews
- Memory usage: ~95MB

## 🤝 Contributing

1. Fork repo
2. Create feature branch
3. Submit PR
4. Watch the bot review it! 😄

## 📄 License

MIT License

---

⭐ **Star if this helped automate your code reviews!**
