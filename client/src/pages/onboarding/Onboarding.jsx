import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { StepHeader } from '../../components/onboarding/StepHeader';
import { OptionCard } from '../../components/onboarding/OptionCard';
import { BottomNavigation } from '../../components/onboarding/BottomNavigation';
import { GradientButton } from '../../components/ui/GradientButton';
import { ACTIVITY_LEVELS, DAILY_STEPS, GOALS, TIMELINE_PRESETS, DIETS } from '../../data/onboarding/onboardingData.jsx';
import { theme } from '../../components/ui/theme';

export default function Onboarding() {
  const navigate = useNavigate();

  // Top-level Onboarding State Shape
  const [formData, setFormData] = useState({
    firstName: '',
    gender: '',
    age: null,
    height: null,
    currentWeight: null,
    activityLevel: '',
    dailySteps: '',
    goal: '',
    targetWeight: null,
    timeline: '',
    diet: ''
  });

  // Steps flow indices mapping
  const getStepFlow = () => {
    return [
      'welcome',
      'firstName',
      'gender',
      'age',
      'height',
      'currentWeight',
      'activityLevel',
      'dailySteps',
      'goal',
      ...(formData.goal === 'lose_weight' || formData.goal === 'gain_weight' ? ['targetWeight'] : []),
      'timeline',
      'diet',
      'loading',
      'summary'
    ];
  };

  const stepFlow = getStepFlow();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = stepFlow[currentStepIndex];

  // Dynamic Validation Error States
  const [inputError, setInputError] = useState('');

  // ── Exit & Tab Close Protection (beforeunload) ──
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (currentStepIndex > 0 && currentStepIndex < stepFlow.length - 2) {
        e.preventDefault();
        e.returnValue = 'Your onboarding progress will be lost. Are you sure you want to leave?';
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [currentStepIndex, stepFlow.length]);

  // ── Accidental Back Button Route Protection (popstate) ──
  useEffect(() => {
    if (currentStepIndex > 0 && currentStepIndex < stepFlow.length - 1) {
      window.history.pushState(null, '', window.location.pathname);

      const handlePopState = () => {
        const confirmExit = window.confirm(
          'Are you sure you want to exit onboarding? Your progress will be lost.'
        );
        if (!confirmExit) {
          window.history.pushState(null, '', window.location.pathname);
        } else {
          window.removeEventListener('popstate', handlePopState);
          navigate('/login');
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => window.removeEventListener('popstate', handlePopState);
    }
  }, [currentStepIndex, stepFlow.length, navigate]);

  // ── Sequential Loader Logic ──
  const [checklistIndex, setChecklistIndex] = useState(0);
  const loadingSteps = [
    'Understanding your profile',
    'Calculating your goals',
    'Preparing your nutrition plan',
    'Personalizing your experience',
    'Setting up your dashboard'
  ];

  useEffect(() => {
    if (currentStep === 'loading') {
      const interval = setInterval(() => {
        setChecklistIndex((prev) => {
          if (prev < loadingSteps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(interval);
            setTimeout(() => {
              setCurrentStepIndex((curr) => curr + 1);
            }, 700);
            return prev;
          }
        });
      }, 800);
      return () => clearInterval(interval);
    }
  }, [currentStep]);

  // ── Progress bar calculation ──
  const getProgressPercent = () => {
    if (currentStep === 'welcome') return 0;
    if (currentStep === 'loading' || currentStep === 'summary') return 100;
    const totalQuestionSteps = stepFlow.length - 3;
    const currentQuestionIndex = currentStepIndex;
    return Math.round((currentQuestionIndex / totalQuestionSteps) * 100);
  };

  // ── Next & Back navigation trigger validation checks ──
  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setInputError('');
    setCurrentStepIndex((curr) => curr + 1);
  };

  const handleBack = () => {
    setInputError('');
    setCurrentStepIndex((curr) => curr - 1);
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 'firstName':
        if (!formData.firstName.trim()) {
          setInputError('Please enter your name.');
          return false;
        }
        return true;
      case 'gender':
        if (!formData.gender) {
          setInputError('Please select your gender.');
          return false;
        }
        return true;
      case 'age':
        const ageVal = Number(formData.age);
        if (!formData.age || isNaN(ageVal) || ageVal < 13 || ageVal > 100) {
          setInputError('Age must be between 13 and 100.');
          return false;
        }
        return true;
      case 'height':
        const heightVal = Number(formData.height);
        if (!formData.height || isNaN(heightVal) || heightVal < 100 || heightVal > 250) {
          setInputError('Height must be between 100 and 250 cm.');
          return false;
        }
        return true;
      case 'currentWeight':
        const weightVal = Number(formData.currentWeight);
        if (!formData.currentWeight || isNaN(weightVal) || weightVal < 30 || weightVal > 300) {
          setInputError('Weight must be between 30 and 300 kg.');
          return false;
        }
        return true;
      case 'activityLevel':
        if (!formData.activityLevel) {
          setInputError('Please select your activity level.');
          return false;
        }
        return true;
      case 'dailySteps':
        if (!formData.dailySteps) {
          setInputError('Please select your daily step average.');
          return false;
        }
        return true;
      case 'goal':
        if (!formData.goal) {
          setInputError('Please select your primary goal.');
          return false;
        }
        return true;
      case 'targetWeight':
        const targetVal = Number(formData.targetWeight);
        const currentW = Number(formData.currentWeight);
        if (!formData.targetWeight || isNaN(targetVal) || targetVal < 30 || targetVal > 300) {
          setInputError('Target weight must be between 30 and 300 kg.');
          return false;
        }
        if (formData.goal === 'lose_weight' && targetVal >= currentW) {
          setInputError('Target weight must be lower than your current weight.');
          return false;
        }
        if (formData.goal === 'gain_weight' && targetVal <= currentW) {
          setInputError('Target weight must be higher than your current weight.');
          return false;
        }
        return true;
      case 'timeline':
        if (!formData.timeline) {
          setInputError('Please select a target timeline.');
          return false;
        }
        return true;
      case 'diet':
        if (!formData.diet) {
          setInputError('Please select your diet preference.');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const isContinueDisabled = () => {
    switch (currentStep) {
      case 'firstName':
        return !formData.firstName.trim();
      case 'gender':
        return !formData.gender;
      case 'age':
        return !formData.age;
      case 'height':
        return !formData.height;
      case 'currentWeight':
        return !formData.currentWeight;
      case 'activityLevel':
        return !formData.activityLevel;
      case 'dailySteps':
        return !formData.dailySteps;
      case 'goal':
        return !formData.goal;
      case 'targetWeight':
        return !formData.targetWeight;
      case 'timeline':
        return !formData.timeline;
      case 'diet':
        return !formData.diet;
      default:
        return false;
    }
  };

  const renderContent = () => {
    switch (currentStep) {
      case 'welcome':
        return (
          <div className="flex flex-col items-center text-center py-6 select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="text-5xl mb-6"
            >
              👋
            </motion.div>
            <h1 className={theme.typography.h1 + ' mb-3'}>
              Welcome to Calory
            </h1>
            <p className={theme.typography.body + ' max-w-sm mb-1'}>
              Let&apos;s build a personalized nutrition journey for you.
            </p>
            <p className={theme.typography.caption + ' mb-8'}>
              This takes less than 2 minutes.
            </p>

            <div className="w-full max-w-xs mt-2">
              <GradientButton onClick={handleNext}>
                Get Started
              </GradientButton>
            </div>

            <div className={`text-[11px] ${theme.colors.textMuted} mt-6 flex items-center gap-1.5 font-medium tracking-wide`}>
              <span>🔒</span> Your information stays private.
            </div>
          </div>
        );

      case 'firstName':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What should we call you?
              </h2>
              <p className={theme.typography.caption}>
                Your first name is sufficient.
              </p>
            </div>
            <Input
              placeholder="First Name"
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              error={inputError}
              autoFocus
            />
          </div>
        );

      case 'gender':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What&apos;s your gender?
              </h2>
              <p className={theme.typography.caption}>
                To calibrate BMR outputs.
              </p>
            </div>
            <div className="flex flex-col gap-3.5">
              {[
                { id: 'male', title: 'Male' },
                { id: 'female', title: 'Female' },
                { id: 'prefer_not', title: 'Prefer not to say' }
              ].map((g) => (
                <OptionCard
                  key={g.id}
                  selected={formData.gender === g.id}
                  title={g.title}
                  onClick={() => {
                    setFormData({ ...formData, gender: g.id });
                    setInputError('');
                  }}
                />
              ))}
            </div>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'age':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                How old are you?
              </h2>
              <p className={theme.typography.caption}>
                Age helps adjust target metabolism bounds.
              </p>
            </div>
            <Input
              placeholder="Age (13 - 100)"
              type="number"
              min="13"
              max="100"
              value={formData.age || ''}
              onChange={(e) => setFormData({ ...formData, age: e.target.value ? parseInt(e.target.value, 10) : '' })}
              error={inputError}
              autoFocus
            />
          </div>
        );

      case 'height':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                How tall are you?
              </h2>
              <p className={theme.typography.caption}>
                Input your height in centimeters.
              </p>
            </div>
            <div className="relative">
              <Input
                placeholder="Height (100 - 250)"
                type="number"
                min="100"
                max="250"
                value={formData.height || ''}
                onChange={(e) => setFormData({ ...formData, height: e.target.value ? parseInt(e.target.value, 10) : '' })}
                error={inputError}
                autoFocus
              />
              <span className={`absolute right-4.5 top-3.5 ${theme.colors.textMuted} text-xs font-semibold select-none`}>
                cm
              </span>
            </div>
          </div>
        );

      case 'currentWeight':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What is your current weight?
              </h2>
              <p className={theme.typography.caption}>
                Input your weight in kilograms.
              </p>
            </div>
            <div className="relative">
              <Input
                placeholder="Current Weight (30 - 300)"
                type="number"
                min="30"
                max="300"
                value={formData.currentWeight || ''}
                onChange={(e) => setFormData({ ...formData, currentWeight: e.target.value ? parseFloat(e.target.value) : '' })}
                error={inputError}
                autoFocus
              />
              <span className={`absolute right-4.5 top-3.5 ${theme.colors.textMuted} text-xs font-semibold select-none`}>
                kg
              </span>
            </div>
          </div>
        );

      case 'activityLevel':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What&apos;s your activity level?
              </h2>
              <p className={theme.typography.caption}>
                Helps define daily active energy targets.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {ACTIVITY_LEVELS.map((act) => (
                <OptionCard
                  key={act.id}
                  selected={formData.activityLevel === act.id}
                  title={act.title}
                  description={act.description}
                  icon={act.icon}
                  onClick={() => {
                    setFormData({ ...formData, activityLevel: act.id });
                    setInputError('');
                  }}
                />
              ))}
            </div>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'dailySteps':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                How many steps do you walk every day?
              </h2>
              <p className={theme.typography.caption}>
                Choose the bracket that closest represents your walking pattern.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {DAILY_STEPS.map((steps) => (
                <OptionCard
                  key={steps.id}
                  selected={formData.dailySteps === steps.id}
                  title={steps.title}
                  description={steps.description}
                  icon={steps.icon}
                  onClick={() => {
                    setFormData({ ...formData, dailySteps: steps.id });
                    setInputError('');
                  }}
                />
              ))}
            </div>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'goal':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What&apos;s your primary goal?
              </h2>
              <p className={theme.typography.caption}>
                We will personalize nutrition to match this goal choice.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {GOALS.map((g) => (
                <OptionCard
                  key={g.id}
                  selected={formData.goal === g.id}
                  title={g.title}
                  description={g.description}
                  icon={g.icon}
                  onClick={() => {
                    setFormData({ ...formData, goal: g.id });
                    setInputError('');
                  }}
                />
              ))}
            </div>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'targetWeight':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                What&apos;s your target weight?
              </h2>
              <p className={theme.typography.caption}>
                {formData.goal === 'lose_weight'
                  ? `Must be lower than current weight (${formData.currentWeight} kg).`
                  : `Must be higher than current weight (${formData.currentWeight} kg).`}
              </p>
            </div>
            <div className="relative">
              <Input
                placeholder="Target Weight (30 - 300)"
                type="number"
                min="30"
                max="300"
                value={formData.targetWeight || ''}
                onChange={(e) => setFormData({ ...formData, targetWeight: e.target.value ? parseFloat(e.target.value) : '' })}
                error={inputError}
                autoFocus
              />
              <span className={`absolute right-4.5 top-3.5 ${theme.colors.textMuted} text-xs font-semibold select-none`}>
                kg
              </span>
            </div>
          </div>
        );

      case 'timeline':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                When would you like to reach your goal?
              </h2>
              <p className={theme.typography.caption}>
                Select your target duration.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {TIMELINE_PRESETS.map((t) => (
                <div key={t.id} className="col-span-1">
                  <OptionCard
                    selected={formData.timeline === t.id}
                    title={t.label}
                    layout="stacked"
                    onClick={() => {
                      setFormData({ ...formData, timeline: t.id });
                      setInputError('');
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Muted timeline helper note */}
            <p className={`${theme.typography.caption} leading-relaxed italic text-center mt-2 select-none`}>
              ℹ️ Healthy weight loss is generally around 0.5–1 kg per week.
            </p>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'diet':
        return (
          <div className="flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-2.5">
              <h2 className={theme.typography.h2}>
                How would you describe your eating style?
              </h2>
              <p className={theme.typography.caption}>
                To tailor recipes and suggestions.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {DIETS.map((d) => (
                <OptionCard
                  key={d.id}
                  selected={formData.diet === d.id}
                  title={d.title}
                  description={d.description}
                  icon={d.icon}
                  onClick={() => {
                    setFormData({ ...formData, diet: d.id });
                    setInputError('');
                  }}
                />
              ))}
            </div>
            {inputError && <p className={`text-xs font-medium mt-1 ${theme.colors.errorText}`}>{inputError}</p>}
          </div>
        );

      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center py-8 min-h-[300px]">
            {/* Spinning/circular loader elements */}
            <div className="relative h-16 w-16 mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10" />
              <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin" />
            </div>

            <h2 className="text-lg font-bold text-white mb-6">
              Creating your personalized health profile...
            </h2>

            {/* Sequential Checklist ticks */}
            <div className="flex flex-col gap-3.5 w-full max-w-sm px-6">
              {loadingSteps.map((step, idx) => {
                const isActive = idx === checklistIndex;
                const isCompleted = idx < checklistIndex;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0.3, y: 5 }}
                    animate={{
                      opacity: isActive || isCompleted ? 1 : 0.3,
                      y: 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3.5 select-none"
                  >
                    <div
                      className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${theme.transitions.all} ${
                        isCompleted
                          ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                          : isActive
                          ? 'border-indigo-500 animate-pulse text-indigo-400'
                          : 'border-zinc-800 text-zinc-600'
                      }`}
                    >
                      {isCompleted ? (
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <div className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-indigo-500' : 'bg-transparent'}`} />
                      )}
                    </div>
                    <span
                      className={`text-xs font-semibold transition-colors ${
                        isCompleted
                          ? 'text-zinc-300'
                          : isActive
                          ? 'text-indigo-400 font-bold'
                          : theme.colors.textMuted
                      }`}
                    >
                      {step}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        );

      case 'summary':
        const showTargetWeight = formData.goal === 'lose_weight' || formData.goal === 'gain_weight';
        const formattedGoal = GOALS.find((g) => g.id === formData.goal)?.title || formData.goal;
        const formattedActivity = ACTIVITY_LEVELS.find((a) => a.id === formData.activityLevel)?.title || formData.activityLevel;
        const formattedSteps = DAILY_STEPS.find((s) => s.id === formData.dailySteps)?.title || formData.dailySteps;
        const formattedDiet = DIETS.find((d) => d.id === formData.diet)?.title || formData.diet;
        const formattedTimeline = TIMELINE_PRESETS.find((t) => t.id === formData.timeline)?.label || formData.timeline;

        const summaryItems = [
          { label: 'First Name', value: formData.firstName },
          { label: 'Gender', value: formData.gender ? formData.gender.replace('_', ' ') : '' },
          { label: 'Age', value: `${formData.age} years` },
          { label: 'Height', value: `${formData.height} cm` },
          { label: 'Current Weight', value: `${formData.currentWeight} kg` },
          ...(showTargetWeight ? [{ label: 'Target Weight', value: `${formData.targetWeight} kg` }] : []),
          { label: 'Activity Level', value: formattedActivity },
          { label: 'Daily Steps', value: formattedSteps },
          { label: 'Diet Preference', value: formattedDiet },
          { label: 'Goal', value: formattedGoal },
          { label: 'Timeline', value: formattedTimeline || 'Not Applicable' }
        ];

        return (
          <div className="flex flex-col gap-6 py-2 select-none">
            <div className="text-center flex flex-col gap-2.5">
              <div className="text-4xl">🎉</div>
              <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
                Profile Ready!
              </h2>
              <p className={theme.typography.caption}>
                Here is a summary of the profile details that will be stored in your account.
              </p>
            </div>

            {/* Scorecard table layout representing exactly MongoDB structure */}
            <div className={`border ${theme.colors.cardBorder} bg-zinc-950/65 rounded-2xl overflow-hidden shadow-inner`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.04] text-xs">
                {summaryItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-3.5 border-b border-white/[0.04]"
                  >
                    <span className={`${theme.colors.textMuted} font-medium tracking-wide uppercase text-[10px]`}>
                      {item.label}
                    </span>
                    <span className="text-zinc-100 font-semibold capitalize max-w-[150px] text-right truncate">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Creation note and action button */}
            <div className="text-center flex flex-col gap-4 mt-2">
              <p className={`${theme.typography.caption} max-w-sm mx-auto leading-relaxed italic`}>
                Your personalized nutrition plan will be generated after creating your account.
              </p>
              <div className="w-full max-w-xs mx-auto">
                <GradientButton onClick={() => navigate('/')}>
                  Complete Onboarding
                </GradientButton>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const showProgress = currentStep !== 'welcome' && currentStep !== 'loading' && currentStep !== 'summary';

  return (
    <div className={`min-h-screen w-full flex items-center justify-center ${theme.colors.bg} relative overflow-y-auto px-4 py-8 sm:px-6`}>
      {/* ── Background Mesh ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-500/[0.025] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 h-[600px] w-[600px] rounded-full bg-purple-500/[0.025] blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
      </div>

      {/* ── Desktop/Tablet Card Container (Max Width 650px) ── */}
      <div className="w-full max-w-[650px] z-10 flex flex-col gap-6">
        {showProgress && (
          <StepHeader progressPercent={getProgressPercent()} showProgress={showProgress} />
        )}

        <Card className="w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>

          {/* Conditional Navigation Controls */}
          {showProgress && (
            <BottomNavigation
              onNext={handleNext}
              onBack={handleBack}
              nextDisabled={isContinueDisabled()}
              showBack={currentStepIndex > 1}
            />
          )}
        </Card>
      </div>
    </div>
  );
}
