import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingCalculator = () => {
    const [selections, setSelections] = useState({
        projectType: '',
        teamSize: '',
        duration: '',
        features: [],
    });

    const projectTypes = [
        { id: 'mvp', label: 'MVP / Prototype', multiplier: 1 },
        { id: 'web', label: 'Web Application', multiplier: 1.5 },
        { id: 'mobile', label: 'Mobile App', multiplier: 1.8 },
        { id: 'enterprise', label: 'Enterprise Solution', multiplier: 2.5 },
        { id: 'ai', label: 'AI/ML Project', multiplier: 2.2 },
    ];

    const teamSizes = [
        { id: 'small', label: '1-2 developers', baseRate: 5000 },
        { id: 'medium', label: '3-5 developers', baseRate: 12000 },
        { id: 'large', label: '6-10 developers', baseRate: 25000 },
        { id: 'enterprise', label: '10+ developers', baseRate: 45000 },
    ];

    const durations = [
        { id: '1month', label: '1 month', months: 1 },
        { id: '3months', label: '3 months', months: 3 },
        { id: '6months', label: '6 months', months: 6 },
        { id: '12months', label: '12 months', months: 12 },
    ];

    const additionalFeatures = [
        { id: 'design', label: 'UI/UX Design', cost: 3000 },
        { id: 'devops', label: 'DevOps Setup', cost: 2500 },
        { id: 'testing', label: 'QA & Testing', cost: 2000 },
        { id: 'maintenance', label: 'Maintenance Plan', cost: 1500 },
        { id: 'analytics', label: 'Analytics Integration', cost: 1000 },
        { id: 'support', label: '24/7 Support', cost: 3000 },
    ];

    const estimate = useMemo(() => {
        if (!selections.projectType || !selections.teamSize || !selections.duration) {
            return null;
        }

        const project = projectTypes.find(p => p.id === selections.projectType);
        const team = teamSizes.find(t => t.id === selections.teamSize);
        const duration = durations.find(d => d.id === selections.duration);

        if (!project || !team || !duration) return null;

        const baseEstimate = team.baseRate * duration.months * project.multiplier;
        const featuresTotal = selections.features.reduce((sum, featureId) => {
            const feature = additionalFeatures.find(f => f.id === featureId);
            return sum + (feature?.cost || 0);
        }, 0);

        const total = baseEstimate + featuresTotal;

        return {
            base: baseEstimate,
            features: featuresTotal,
            total,
            monthly: total / duration.months,
        };
    }, [selections]);

    const toggleFeature = (featureId) => {
        setSelections(prev => ({
            ...prev,
            features: prev.features.includes(featureId)
                ? prev.features.filter(f => f !== featureId)
                : [...prev.features, featureId]
        }));
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="card p-8">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                    <Calculator size={24} className="text-white" />
                </div>
                <div>
                    <h2 className="font-display font-bold text-xl text-dark-900 dark:text-white">
                        Project Cost Estimator
                    </h2>
                    <p className="text-dark-500 text-sm">Get an instant estimate for your project</p>
                </div>
            </div>

            <div className="space-y-8">
                {/* Project Type */}
                <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-3">
                        Project Type
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {projectTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setSelections(prev => ({ ...prev, projectType: type.id }))}
                                className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${selections.projectType === type.id
                                        ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                        : 'border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:border-primary-300'
                                    }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Team Size */}
                <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-3">
                        Team Size
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {teamSizes.map((size) => (
                            <button
                                key={size.id}
                                onClick={() => setSelections(prev => ({ ...prev, teamSize: size.id }))}
                                className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${selections.teamSize === size.id
                                        ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                        : 'border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:border-primary-300'
                                    }`}
                            >
                                {size.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Duration */}
                <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-3">
                        Project Duration
                    </label>
                    <div className="grid grid-cols-4 gap-3">
                        {durations.map((dur) => (
                            <button
                                key={dur.id}
                                onClick={() => setSelections(prev => ({ ...prev, duration: dur.id }))}
                                className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${selections.duration === dur.id
                                        ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                        : 'border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:border-primary-300'
                                    }`}
                            >
                                {dur.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Additional Features */}
                <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-3">
                        Additional Features
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {additionalFeatures.map((feature) => (
                            <button
                                key={feature.id}
                                onClick={() => toggleFeature(feature.id)}
                                className={`px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all duration-300 flex items-center justify-between ${selections.features.includes(feature.id)
                                        ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400'
                                        : 'border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:border-primary-300'
                                    }`}
                            >
                                <span>{feature.label}</span>
                                {selections.features.includes(feature.id) && (
                                    <Check size={16} className="text-primary-500" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Estimate Result */}
                {estimate && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                            <div>
                                <p className="text-dark-500 text-sm mb-1">Estimated Total</p>
                                <p className="text-4xl font-display font-bold gradient-text">
                                    {formatCurrency(estimate.total)}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-dark-500 text-sm mb-1">Monthly Rate</p>
                                <p className="text-xl font-semibold text-dark-900 dark:text-white">
                                    {formatCurrency(estimate.monthly)}/mo
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 text-sm text-dark-600 dark:text-dark-400">
                                <p>Base: {formatCurrency(estimate.base)} | Features: {formatCurrency(estimate.features)}</p>
                            </div>
                            <Link to="/contact">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-primary py-2 px-6 text-sm"
                                >
                                    <span className="flex items-center gap-2">
                                        Get Detailed Quote
                                        <ArrowRight size={16} />
                                    </span>
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default PricingCalculator;
