import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/AlertKore/Navigation';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { 
  MapPin, 
  Bell, 
  Thermometer, 
  Wind, 
  Droplets, 
  Sun,
  ArrowRight,
  ArrowLeft,
  Check,
  User,
  Mail,
  Building2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const alertTypes = [
  { id: 'weather', icon: Thermometer, label: 'Weather Alerts', description: 'Temperature, storms, precipitation' },
  { id: 'air', icon: Wind, label: 'Air Quality', description: 'AQI, pollution, allergens' },
  { id: 'uv', icon: Sun, label: 'UV Index', description: 'Solar radiation, exposure risk' },
  { id: 'flood', icon: Droplets, label: 'Flood Risk', description: 'Water levels, flood warnings' },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    location: '',
    alerts: [] as string[],
    frequency: 'realtime',
  });

  const totalSteps = 4;

  const handleAlertToggle = (alertId: string) => {
    setFormData((prev) => ({
      ...prev,
      alerts: prev.alerts.includes(alertId)
        ? prev.alerts.filter((id) => id !== alertId)
        : [...prev.alerts, alertId],
    }));
  };

  const handleSubmit = () => {
    toast.success('Welcome to AlertKore! Your environmental intelligence is now active.');
    navigate('/intelligence');
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.email;
      case 2:
        return formData.location;
      case 3:
        return formData.alerts.length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <>
      <Helmet>
        <title>Get Started | AlertKore™</title>
        <meta 
          name="description" 
          content="Set up your AlertKore environmental intelligence profile. Personalized alerts and monitoring tailored to your needs." 
        />
      </Helmet>

      <CustomCursor />
      <div className="grain-overlay" />
      <MeshBackground />
      <Navigation />

      <main className="relative z-10 min-h-screen flex items-center justify-center pt-20 pb-12 px-4">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between mb-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-display ${
                    s === step
                      ? 'bg-gradient-primary text-primary-foreground'
                      : s < step
                      ? 'bg-accent text-accent-foreground'
                      : 'glass text-muted-foreground'
                  }`}
                >
                  {s < step ? <Check className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
            <div className="h-1 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-primary"
                initial={{ width: 0 }}
                animate={{ width: `${(step / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Form Card */}
          <motion.div
            className="glass rounded-3xl p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <AnimatePresence mode="wait">
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-display text-2xl md:text-3xl mb-2">
                    Let's Get <span className="gradient-text">Started</span>
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Tell us a bit about yourself to personalize your experience.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="text-meta block mb-2">Your Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full glass rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-meta block mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full glass rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-meta block mb-2">Company (Optional)</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full glass rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="Acme Inc."
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Location */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-display text-2xl md:text-3xl mb-2">
                    Your <span className="gradient-text">Location</span>
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    We need your location to provide accurate environmental data.
                  </p>

                  <div className="space-y-6">
                    <div>
                      <label className="text-meta block mb-2">Primary Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full glass rounded-xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                          placeholder="New York, NY"
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if ('geolocation' in navigator) {
                          navigator.geolocation.getCurrentPosition(
                            () => {
                              setFormData({ ...formData, location: 'Current Location (GPS)' });
                              toast.success('Location detected!');
                            },
                            () => {
                              toast.error('Could not detect location. Please enter manually.');
                            }
                          );
                        }
                      }}
                      className="w-full glass rounded-xl py-4 px-6 flex items-center justify-center gap-2 hover:bg-secondary transition-colors"
                    >
                      <MapPin className="w-5 h-5 text-accent" />
                      <span className="text-foreground">Use Current Location</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Alert Preferences */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-display text-2xl md:text-3xl mb-2">
                    Alert <span className="gradient-text">Preferences</span>
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Choose which environmental alerts matter most to you.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {alertTypes.map((alert) => {
                      const Icon = alert.icon;
                      const isSelected = formData.alerts.includes(alert.id);
                      return (
                        <button
                          key={alert.id}
                          onClick={() => handleAlertToggle(alert.id)}
                          className={`p-6 rounded-2xl text-left transition-all ${
                            isSelected
                              ? 'bg-primary/20 border-2 border-primary'
                              : 'glass hover:bg-secondary'
                          }`}
                        >
                          <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-accent' : 'text-muted-foreground'}`} />
                          <div className="text-display text-sm text-foreground">{alert.label}</div>
                          <div className="text-xs text-muted-foreground mt-1">{alert.description}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Notification Frequency */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-display text-2xl md:text-3xl mb-2">
                    Notification <span className="gradient-text">Frequency</span>
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    How often would you like to receive updates?
                  </p>

                  <div className="space-y-4">
                    {[
                      { id: 'realtime', label: 'Real-Time', description: 'Instant alerts for all events' },
                      { id: 'hourly', label: 'Hourly Digest', description: 'Summary every hour' },
                      { id: 'daily', label: 'Daily Brief', description: 'Morning summary' },
                      { id: 'critical', label: 'Critical Only', description: 'Only severe weather events' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setFormData({ ...formData, frequency: option.id })}
                        className={`w-full p-6 rounded-2xl text-left flex items-center justify-between transition-all ${
                          formData.frequency === option.id
                            ? 'bg-primary/20 border-2 border-primary'
                            : 'glass hover:bg-secondary'
                        }`}
                      >
                        <div>
                          <div className="text-display text-foreground">{option.label}</div>
                          <div className="text-sm text-muted-foreground">{option.description}</div>
                        </div>
                        <Bell className={`w-6 h-6 ${formData.frequency === option.id ? 'text-accent' : 'text-muted-foreground'}`} />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={() => {
                  if (step < totalSteps) {
                    setStep(step + 1);
                  } else {
                    handleSubmit();
                  }
                }}
                disabled={!canProceed()}
                className={`flex items-center gap-2 px-8 py-3 rounded-full font-display text-sm uppercase tracking-wider transition-all ${
                  canProceed()
                    ? 'bg-gradient-primary text-primary-foreground'
                    : 'glass text-muted-foreground cursor-not-allowed'
                }`}
              >
                {step === totalSteps ? 'Activate' : 'Continue'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
};

export default Onboarding;
