# Fitness Quiz with Stripe Checkout

A production-grade multi-step fitness quiz with real-time calculations, exit intent popup, and Stripe-powered checkout for subscriptions and one-time payments.

## Features

- **Multi-Step Quiz**: Animated, smooth transitions between steps with progress tracking
- **Real-Time Validation**: BMI calculations, weight/height validation, and goal weight checks
- **Conditional Logic**: Questions can be shown/hidden based on previous answers
- **Exit Intent Detection**: Modal popup when users try to leave the quiz
- **State Persistence**: Quiz progress saved to localStorage
- **Stripe Integration**: Support for both subscription and one-time payments
- **Mobile-First Design**: Fully responsive, optimized for all devices
- **Type-Safe**: Built with TypeScript for type safety
- **Configuration-Driven**: Easy to customize questions, branding, and logic

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Stripe account (test mode is fine for development)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fitness-quiz
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory with the following:

```env
# Stripe Configuration
# Get these from your Stripe Dashboard: https://dashboard.stripe.com/test/apikeys
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here

# Stripe Price IDs
# Create products and prices in Stripe Dashboard, then copy the price IDs here
# Format: price_xxxxxxxxxxxxx
NEXT_PUBLIC_PRICE_BASIC_MONTHLY=price_basic_monthly_test
NEXT_PUBLIC_PRICE_PRO_MONTHLY=price_pro_monthly_test
NEXT_PUBLIC_PRICE_ONETIME=price_onetime_test

# Base URL for redirects
# For local development, use: http://localhost:3000
# For production, use your domain: https://yourdomain.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Stripe Setup

1. **Get API Keys**:
   - Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
   - Copy your test mode Secret Key and Publishable Key
   - Add them to `.env.local`

2. **Create Products and Prices**:
   - Go to Products in Stripe Dashboard
   - Create products for:
     - Basic Monthly Plan (recurring, monthly)
     - Pro Monthly Plan (recurring, monthly)
     - One-Time Program (one-time payment)
   - Copy the Price IDs (format: `price_xxxxxxxxxxxxx`)
   - Add them to `.env.local`

3. **Test Mode**:
   - Use test card numbers from [Stripe Testing](https://stripe.com/docs/testing)
   - Example: `4242 4242 4242 4242` with any future expiry date

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  ├── page.tsx                    # Quiz entry point
  ├── checkout/page.tsx           # Checkout page
  ├── api/checkout/route.ts      # Stripe checkout API route
  └── layout.tsx                  # Root layout

components/
  ├── quiz/                       # Quiz-specific components
  │   ├── QuizContainer.tsx      # Main quiz wrapper
  │   ├── StepContainer.tsx      # Animated step wrapper
  │   ├── ProgressBar.tsx         # Progress indicator
  │   ├── QuizInput.tsx           # Text/number inputs
  │   ├── QuizRadio.tsx           # Radio buttons
  │   ├── QuizSelect.tsx          # Select dropdowns
  │   ├── QuizToggle.tsx          # Unit toggle (lbs/kg)
  │   └── NavigationButtons.tsx   # Next/Back buttons
  ├── ui/                         # Reusable UI components
  │   ├── Button.tsx              # Button component
  │   ├── WarningMessage.tsx      # Validation messages
  │   └── Modal.tsx               # Modal dialog
  └── checkout/                   # Checkout components
      ├── CheckoutSummary.tsx     # Quiz recap
      └── PaymentSection.tsx      # Payment options

lib/
  ├── quizLogic.ts               # BMI, validation, calculations
  └── stripe.ts                  # Stripe client setup

hooks/
  ├── useQuiz.ts                 # Quiz state management
  ├── useQuizValidation.ts       # Real-time validation
  └── useExitIntent.ts           # Exit intent detection

types/
  ├── quiz.ts                    # Quiz type definitions
  └── checkout.ts                # Checkout type definitions

config/
  ├── quizConfig.ts              # Quiz questions configuration
  ├── themeConfig.ts             # Branding/theme configuration
  └── plans.ts                   # Stripe price IDs mapping
```

## Customization

### Modifying Quiz Questions

Edit `config/quizConfig.ts` to add, remove, or modify questions:

```typescript
{
  id: "question_id",
  type: QuestionType.TEXT, // or NUMBER, RADIO, SELECT, TOGGLE
  label: "Your question text",
  validation: {
    required: true,
    min: 0,
    max: 100,
  },
  condition: {  // Optional: show only if condition is met
    questionId: "previous_question",
    operator: "equals",
    value: "yes",
  },
}
```

### Customizing Branding

Edit `config/themeConfig.ts` to change colors, logo, and copy:

```typescript
export const defaultTheme: ThemeConfig = {
  primaryColor: "#3b82f6",
  secondaryColor: "#1e40af",
  accentColor: "#10b981",
  brandName: "Your Brand",
  copy: {
    quizTitle: "Your Quiz Title",
    quizDescription: "Your description",
    ctaText: "Get Started",
  },
};
```

### Adding More Questions

The quiz currently has 5 steps with example questions. To expand to 30 questions:

1. Add more steps to `config/quizConfig.ts`
2. Add questions to existing steps
3. The quiz will automatically handle navigation and validation

### Modifying Validation Logic

Edit `lib/quizLogic.ts` to customize:
- BMI calculation ranges
- Weight/height validation rules
- Goal weight validation
- Safe weight range calculations

## Key Features Explained

### Real-Time Calculations

- BMI is calculated automatically when height and weight are entered
- Goal weight is validated against current weight and height
- Educational messages appear based on BMI category
- Auto-correct suggestions for extreme values

### Exit Intent

- Triggers when user tries to:
  - Close the browser tab
  - Navigate away using browser back button
  - Navigate to a different route
- Shows modal with "Continue" or "Save & Exit" options
- Throttled to once per session

### State Persistence

- Quiz answers are automatically saved to localStorage
- Progress is restored on page reload
- State is cleared on quiz completion

### Stripe Integration

- Server-side checkout session creation
- Quiz metadata passed to Stripe (BMI, goal, plan tier)
- Supports both subscription and one-time payment modes
- Test mode ready

## Building for Production

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `STRIPE_SECRET_KEY` | Stripe secret key (server-side) | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (client-side) | Yes |
| `NEXT_PUBLIC_PRICE_BASIC_MONTHLY` | Basic monthly plan price ID | Yes |
| `NEXT_PUBLIC_PRICE_PRO_MONTHLY` | Pro monthly plan price ID | Yes |
| `NEXT_PUBLIC_PRICE_ONETIME` | One-time payment price ID | Yes |
| `NEXT_PUBLIC_BASE_URL` | Base URL for redirects | Yes |

## Testing

The quiz includes validation for:
- Required fields
- Realistic height/weight ranges
- BMI calculations
- Goal weight validation
- Conditional question logic

Use Stripe test mode cards for testing payments:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

## Troubleshooting

### Stripe Errors

- Ensure API keys are in test mode
- Verify price IDs are correct
- Check that products are created in Stripe Dashboard

### Quiz Not Saving

- Check browser localStorage is enabled
- Verify no browser extensions are blocking storage

### Validation Not Working

- Ensure question IDs match in config and components
- Check that validation rules are properly defined

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
