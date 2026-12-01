// Public course content. Keep these identifiers stable when editing the book.
window.CURRICULUM = {
  parts: [
    { id: 'foundations', title: 'Part I · Rebuilding the foundations', chapters: ['ch1', 'ch2', 'ch3', 'ch4', 'de'] },
    { id: 'inference', title: 'Part II · Probability and evidence', chapters: ['ch5', 'ch6'] },
    { id: 'research', title: 'Part III · Models and research design', chapters: ['ch7', 'ch7a', 'ch7b'] },
    { id: 'computation', title: 'Part IV · Computation and learning', chapters: ['ch8', 'ch9', 'ch10', 'ch11', 'ch12'] },
    { id: 'capstone', title: 'Part V · Putting research into practice', chapters: ['ch13'] }
  ],
  chapters: [
    {
      id: 'ch1', title: 'Chapter 1 · Data, notation, Python, and R', hours: [40, 60], part: 'foundations', prerequisites: [],
      summary: 'Start with five response times. Rebuild the meaning of a data value, a symbol, a summary, and a line of code. Ask what was measured and who the measurements represent before drawing conclusions.',
      sections: [
        { id: 'data-and-notation', title: 'Observations, variables, and reading notation', objectives: ['Identify observations, numerical and categorical variables, populations, and samples.', 'Distinguish a number, a mathematical variable, and a programming name.', 'Read subscripts, arithmetic, and a mean formula aloud with units.'] },
        { id: 'center-and-spread', title: 'Mean, median, variance, and standard deviation', objectives: ['Explain what each summary retains and leaves out.', 'Calculate summaries by hand and reconcile Python and R variance conventions.', 'Predict the effect of adding a constant, changing units, and an extreme observation.'] },
        { id: 'data-in-code', title: 'Tables, arrays, vectors, and simple functions', objectives: ['Read a small CSV and select rows and columns.', 'Compare zero-based and one-based positions, and pandas labels versus positions.', 'Write a short function only when it clarifies a repeated calculation.'] },
        { id: 'missing-and-outliers', title: 'Missing values, outliers, summaries, and plots', objectives: ['State the missing-value rule before calculating.', 'Use dot plots, histograms, and boxplots to examine a distribution.', 'Investigate extreme values and compare sensitivity without silently deleting them.'] },
        { id: 'sampling-and-measurement', title: 'Sampling bias and measurement quality', objectives: ['Name the independent person or group behind the rows.', 'Distinguish reliability from validity and selection bias from random variation.', 'Write a descriptive result whose population claims match the sampling design.'] }
      ],
      resources: [
        { title: 'OpenStax · Introductory Statistics, 2e', section: 'Source §1.1 · Definitions of Statistics, Probability, and Key Terms', url: 'https://openstax.org/books/introductory-statistics-2e/pages/1-1-definitions-of-statistics-probability-and-key-terms', focus: 'Population, sample, and variable; make your own example for each.', skip: 'Detailed probability calculations until Chapter 5 of this course.', minutes: 25, required: false, verified: '2026-11-30' },
        { title: 'R for Data Science, 2e', section: 'Source Chapter 2 · Workflow: basics', url: 'https://r4ds.hadley.nz/workflow-basics.html', focus: 'Assignment, names, comments, and calling functions.', skip: 'Optional editor shortcuts until you need them.', minutes: 30, required: false, verified: '2026-11-30' },
        { title: 'Scientific Python Lectures', section: 'The NumPy array object', url: 'https://lectures.scientific-python.org/intro/numpy/array_object.html', focus: 'Creating a one-dimensional array and selecting individual values.', skip: 'Performance comparisons, advanced indexing, and multidimensional examples on the first pass.', minutes: 30, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch2', title: 'Chapter 2 · Algebra and single-variable calculus', hours: [25, 40], part: 'foundations', prerequisites: ['ch1'],
      summary: 'Treat a function as a rule with an input and an output. Connect the slope of a graph and accumulated area to changes in a scientific quantity before introducing general calculus rules.',
      sections: [
        { id: 'algebra-and-functions', title: 'Arithmetic, algebra, functions, and graphs', objectives: ['Refresh fractions, powers, subscripts, and summation in context.', 'Translate an algebraic rule into a table, a plot, and a calculation.', 'Explain exponentials and logarithms using growth and changes of scale.'] },
        { id: 'limits-and-derivatives', title: 'Limits and derivatives', objectives: ['Use a sequence of average slopes to motivate an instantaneous rate.', 'Read derivative notation with the units of output per unit input.', 'Distinguish a function value from its rate of change.'] },
        { id: 'derivative-rules', title: 'Product and chain rules', objectives: ['Identify products and nested functions before differentiating.', 'Work a small numerical example before a symbolic calculation.', 'Check an analytic derivative against nearby function values.'] },
        { id: 'integration-and-taylor', title: 'Integrals and Taylor approximations', objectives: ['Interpret an integral as accumulation with units.', 'Connect derivatives and integrals through a worked area problem.', 'Use a local linear or quadratic approximation and inspect its error away from the expansion point.'] }
      ],
      resources: [
        { title: 'OpenStax · Calculus Volume 1', section: 'Source §3.1 · Defining the Derivative', url: 'https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative', focus: 'Secant slopes, tangent slopes, and the limiting process; draw the quantities.', skip: 'Historical notes and later exercises until the worked examples are comfortable.', minutes: 60, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch3', title: 'Chapter 3 · Linear algebra', hours: [50, 75], part: 'foundations', prerequisites: ['ch1', 'ch2'],
      summary: 'Use geometry and small data tables to make vectors and matrices concrete. Follow dimensions throughout, then connect projections and decompositions to regression and compressed descriptions of data.',
      sections: [
        { id: 'vectors-and-matrices', title: 'Vectors, matrices, dimensions, and multiplication', objectives: ['Draw vectors and label the rows and columns of a matrix.', 'Check dimensions before multiplying and distinguish elementwise from matrix multiplication.', 'Compare Python broadcasting with R vector recycling using small arrays.'] },
        { id: 'systems-and-geometry', title: 'Linear systems, dot products, and norms', objectives: ['Solve and interpret a small system of equations.', 'Explain dot products as alignment and norms as size.', 'Recognize inconsistent systems and nonunique solutions.'] },
        { id: 'subspaces-and-projections', title: 'Rank, bases, orthogonality, and projections', objectives: ['Explain rank as the number of independent directions.', 'Represent one vector using a basis and identify redundant columns.', 'Find a projection and interpret the remaining perpendicular error.'] },
        { id: 'eigenvalues-and-psd', title: 'Eigenvalues, eigenvectors, and positive semidefinite matrices', objectives: ['Identify directions preserved by a matrix transformation.', 'Relate eigenvalues to stretching and covariance geometry.', 'Explain the nonnegative quadratic-form condition without assuming every matrix is invertible.'] },
        { id: 'svd-least-squares-pca', title: 'Singular value decomposition, least squares, and PCA', objectives: ['Describe SVD as changes of coordinates and stretching.', 'Connect a least-squares solution to projection.', 'Explain what PCA preserves, what it discards, and how scaling affects it.'] }
      ],
      resources: [
        { title: 'Mathematics for Machine Learning · 2020', section: 'Source Chapters 2–4 · Linear Algebra; Analytic Geometry; Matrix Decompositions', url: 'https://mml-book.github.io/', focus: 'Small numerical systems, geometric diagrams, and dimensions. Use the author-hosted book link.', skip: 'Long proofs on the first pass; return after completing corresponding local examples.', minutes: 180, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch4', title: 'Chapter 4 · Multivariable calculus', hours: [35, 50], part: 'foundations', prerequisites: ['ch2', 'ch3'],
      summary: 'Study how an output changes when several inputs vary. Build gradients and curvature from one coordinate at a time, then use them to understand regression objectives and numerical checks.',
      sections: [
        { id: 'partial-derivatives-gradients', title: 'Partial derivatives and gradients', objectives: ['Hold other inputs fixed while varying one input.', 'Assemble partial derivatives into a gradient with a stated dimension.', 'Interpret a directional change in a simple response surface.'] },
        { id: 'jacobians-hessians', title: 'Jacobians, Hessians, and multivariable chain rules', objectives: ['Separate vector-valued derivatives from scalar-objective curvature.', 'Track the dimensions of every derivative.', 'Apply the chain rule through two explicitly named intermediate quantities.'] },
        { id: 'matrix-calculus-objectives', title: 'Matrix calculus and regression objectives', objectives: ['Derive the least-squares gradient in small steps.', 'Compare scalar expansion with matrix notation.', 'Check gradients numerically and examine how step size affects the check.'] },
        { id: 'multiple-integrals', title: 'Multiple integrals and changes of variables', objectives: ['Interpret integration over a region as accumulation.', 'Describe why a coordinate transformation changes area or volume.', 'Connect a Jacobian adjustment to probability density transformations.'] }
      ],
      resources: [
        { title: 'Mathematics for Machine Learning · 2020', section: 'Source Chapter 5 · Vector Calculus', url: 'https://mml-book.github.io/', focus: 'Gradients, chain rules, and the dimensions of derivatives; use the author-hosted book link.', skip: 'Dense matrix derivative identities until you can verify a two-variable case.', minutes: 120, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'de', title: 'Optional refresher · Differential equations', hours: [15, 25], part: 'foundations', prerequisites: ['ch2', 'ch3', 'ch4'],
      summary: 'Add this module if continuous-time change becomes useful for your research. It sits after calculus and linear algebra and does not add a prerequisite barrier to Week 1.',
      sections: [
        { id: 'first-order-equations', title: 'First-order separable and linear equations', objectives: ['Identify the unknown function, its derivative, and an initial condition.', 'Solve a small separable or linear equation and check it by substitution.', 'Explain how the initial condition chooses one trajectory.'] },
        { id: 'systems-and-stability', title: 'Systems, equilibria, and stability', objectives: ['Write a pair of interacting rates as a system.', 'Find an equilibrium and study nearby trajectories.', 'Connect matrix eigenvalues with local stability in a linear system.'] },
        { id: 'euler-and-dynamics', title: 'Euler’s method and continuous-time models', objectives: ['Approximate a trajectory using explicit small time steps.', 'Compare results at two step sizes.', 'Connect dynamics to optimization and distinguish numerical failure from model behavior.'] }
      ],
      resources: [
        { title: 'OpenStax · Calculus Volume 2', section: 'Source §4.1 · Basics of Differential Equations', url: 'https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations', focus: 'Unknown functions, initial conditions, and checking a proposed solution.', skip: 'Later solution techniques until this introduction is secure.', minutes: 45, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch5', title: 'Chapter 5 · Probability', hours: [55, 80], part: 'inference', prerequisites: ['ch1', 'ch2'],
      summary: 'Use small sample spaces and simulation to connect probability rules with repeated experiments. Keep independence, conditioning, and the model for the data explicit.',
      sections: [
        { id: 'events-and-counting', title: 'Events, counting, and probability models', objectives: ['List possible outcomes and define an event.', 'Count carefully without treating unequal outcomes as equally likely.', 'Explain why a probability model is an assumption about a process.'] },
        { id: 'conditioning-and-bayes', title: 'Conditional probability, independence, and Bayes’ rule', objectives: ['Restrict the sample space when information is given.', 'Distinguish independence from mutually exclusive events.', 'Update probabilities using a small frequency table and inspect base rates.'] },
        { id: 'random-variables-distributions', title: 'Random variables and distributions', objectives: ['Distinguish a random variable from an observed value.', 'Compare discrete probabilities with continuous densities.', 'Use joint, marginal, and conditional distributions to describe two quantities.'] },
        { id: 'expectation-and-covariance', title: 'Expectation, variance, covariance, and conditional expectation', objectives: ['Interpret expectation as a probability-weighted average.', 'Describe dependence using covariance without treating zero covariance as general independence.', 'Explain conditional expectation as a prediction based on available information.'] },
        { id: 'lln-clt-simulation', title: 'Law of large numbers, central limit theorem, and simulation', objectives: ['Distinguish stabilization of an average from the shape of its sampling distribution.', 'State conditions and limits of each theorem.', 'Simulate a claim using saved draws when comparing Python and R; identical seeds need not give identical draws.'] }
      ],
      resources: [
        { title: 'MIT 18.05 · Spring 2022', section: 'Reading 3 · Conditional Probability, Independence and Bayes’ Theorem', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/mit18_05_s22_class03-prep_pdf/', focus: 'Translate the first conditional-probability examples into counts before symbols.', skip: 'Online reading-question submission; it is not required for this book.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'MIT 18.05 · Spring 2022', section: 'Classes: Reading and In-class Materials · Unit 1, Classes 4–7', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/', focus: 'Random variables, expectation, variance, the central limit theorem, and joint distributions, one class at a time.', skip: 'Exam review and later inference units until Chapter 6 of this course.', minutes: 180, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch6', title: 'Chapter 6 · Statistical inference', hours: [70, 95], part: 'inference', prerequisites: ['ch1', 'ch5'],
      summary: 'Move from a sample summary to an uncertain claim about a population. Ask what repeats in the imagined study, what assumptions justify the calculation, and which conclusions the design supports.',
      sections: [
        { id: 'estimation-and-sampling', title: 'Parameters, estimators, estimates, and sampling distributions', objectives: ['Separate the population quantity, the calculation rule, and its realized answer.', 'Explain standard error as variation of an estimator across repeated samples.', 'Investigate bias, variance, and consistency through simulation.'] },
        { id: 'likelihood-and-mle', title: 'Likelihood and maximum likelihood estimation', objectives: ['Hold observed data fixed while comparing parameter values.', 'Distinguish likelihood from probability over possible data.', 'Locate an estimate and inspect whether the likelihood contains useful information about it.'] },
        { id: 'intervals-tests-effects', title: 'Confidence intervals, hypothesis tests, and effect sizes', objectives: ['Interpret interval coverage as a property of a procedure.', 'Explain a p-value under a specified model without turning it into a probability that a hypothesis is true.', 'Report practical importance and uncertainty alongside statistical significance.'] },
        { id: 'design-power-multiplicity', title: 'Power, precision, sample size, and multiple testing', objectives: ['Relate sample size to the independent information in a design.', 'Plan for meaningful effect sizes and useful precision.', 'Distinguish exploratory work from confirmatory testing and account for multiple comparisons.'] },
        { id: 'resampling-bayes-df', title: 'Bootstrap, permutation, introductory Bayes, and degrees of freedom', objectives: ['Match resampling units to the study design and justify exchangeability for a permutation test.', 'Describe prior, likelihood, and posterior in a simple example.', 'Explain a lost degree of freedom through a constraint, while recognizing that later models use different definitions.'] }
      ],
      resources: [
        { title: 'MIT 18.05 · Spring 2022', section: 'Reading 10b · Maximum Likelihood Estimates', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/mit18_05_s22_class10-prep-b_pdf/', focus: 'What stays fixed, what varies, and how the chosen parameter changes compatibility with the observations.', skip: 'General derivative calculations until the discrete worked example is clear.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'MIT 18.05 · Spring 2022', section: 'Classes: Reading and In-class Materials · Units 2–4', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials/', focus: 'Select the reading matching the current lesson: Bayesian updating, hypothesis tests, or confidence intervals.', skip: 'Regression readings until Chapter 7 of this course; this is a resource map, not a single sitting.', minutes: 180, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch7', title: 'Chapter 7 · Regression and experimental design', hours: [60, 85], part: 'research', prerequisites: ['ch3', 'ch4', 'ch6'],
      summary: 'Choose a model after identifying whether the goal is estimation, prediction, or causal explanation. Pair model fitting with design, diagnostics, honest validation, and an explicit account of uncertainty.',
      sections: [
        { id: 'linear-regression', title: 'Linear regression and interpretation', objectives: ['Explain conditional means, coefficients, intercepts, and residuals.', 'Fit the same data in Python and R and align categorical reference levels.', 'Separate an adjusted association from a causal effect.'] },
        { id: 'logistic-glm', title: 'Logistic regression and generalized linear models', objectives: ['Link the outcome distribution and the mean model.', 'Interpret probabilities, odds, and link-scale coefficients after defining each.', 'Check estimator settings before comparing software output.'] },
        { id: 'interactions-diagnostics', title: 'Interactions, nonlinear relationships, collinearity, and diagnostics', objectives: ['Explain how the meaning of one coefficient changes in an interaction.', 'Use residual patterns and influence to investigate model weaknesses.', 'Distinguish unstable coefficients from poor overall prediction.'] },
        { id: 'experiments-confounding', title: 'Randomization, confounding, and causal diagrams', objectives: ['Specify treatment, outcome, assignment, and the intended causal quantity.', 'Use a small causal diagram to explain adjustment choices.', 'State what randomization supports and what attrition, nonadherence, or measurement error can undermine.'] },
        { id: 'validation-regularization', title: 'Regularization and train/validation/test separation', objectives: ['Explain a penalty as a modeling choice with a bias–variance tradeoff.', 'Choose cross-validation splits that respect people, groups, or time.', 'Use identical saved split identifiers across languages and keep final test data separate from tuning.'] }
      ],
      resources: [
        { title: 'An Introduction to Statistical Learning · Python edition, 2023', section: 'Source Chapter 3 lab · Linear Regression', url: 'https://islp.readthedocs.io/en/latest/labs/Ch03-linreg-lab.html', focus: 'Simple and multiple regression, coefficient interpretation, and diagnostics.', skip: 'Unfamiliar helper abstractions until their inputs and outputs are clear.', minutes: 90, required: false, verified: '2026-11-30' },
        { title: 'tidymodels · Get Started', section: 'Evaluate your model with resampling', url: 'https://www.tidymodels.org/start/resampling/', focus: 'The separate roles of training data, resampling assessments, and the final test set.', skip: 'Package-specific plotting helpers; reproduce the study split first.', minutes: 60, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch7a', title: 'Chapter 7A · Longitudinal data and linear mixed models', hours: [45, 65], part: 'research', prerequisites: ['ch7'],
      summary: 'Repeated rows from one person do not supply the same information as independent people. Model both the scientific mean pattern and dependence, and compare inference settings before comparing p-values.',
      sections: [
        { id: 'repeated-measures', title: 'Repeated measurements and independent research units', objectives: ['Count observations, people, and groups separately.', 'Distinguish within-person change from between-person differences.', 'Identify the level at which treatment or exposure varies and why different effects have different information.'] },
        { id: 'fixed-random-effects', title: 'Fixed effects, random intercepts, and random slopes', objectives: ['Interpret population-average coefficients and person-specific deviations.', 'Compare random-intercept and random-slope predictions.', 'State correlation and covariance assumptions explicitly.'] },
        { id: 'mixed-model-estimation', title: 'Maximum likelihood, restricted maximum likelihood, and tests', objectives: ['Explain what ML and REML estimate and when model comparisons are compatible.', 'Distinguish fixed-effect test degrees of freedom from a count of rows minus parameters.', 'Compare Satterthwaite and Kenward–Roger approximations and document R versus statsmodels inference settings.'] },
        { id: 'dropout-and-diagnostics', title: 'Missing visits, dropout, convergence, and singular fits', objectives: ['Discuss missing-data assumptions and sensitivity to informative dropout.', 'Recognize singular covariance estimates, convergence warnings, and unnecessary complexity.', 'Use diagnostics and justified model comparisons to write an interpretation at the correct level.'] }
      ],
      resources: [
        { title: 'statsmodels · stable documentation', section: 'Linear Mixed Effects Models', url: 'https://www.statsmodels.org/stable/mixed_linear.html', focus: 'Grouping, random intercepts and slopes, and the implementation’s covariance structure.', skip: 'Assuming its default tests match the small-sample approximations in R.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'lmerTest · CRAN reference manual, version 3.2-1 at verification', section: 'summary.lmerModLmerTest and anova.lmerModLmerTest', url: 'https://cran.r-project.org/web/packages/lmerTest/refman/lmerTest.html', focus: 'The ddf argument, Satterthwaite tests, and Kenward–Roger support through pbkrtest.', skip: 'Automatic model-selection helpers on the first pass.', minutes: 45, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch7b', title: 'Chapter 7B · Structural equation modeling', hours: [45, 65], part: 'research', prerequisites: ['ch3', 'ch6', 'ch7', 'ch7a'],
      summary: 'Separate the measurement model from relationships among quantities. A model can reproduce observed covariances while telling a mistaken causal story; identification, design, and alternative explanations remain essential.',
      sections: [
        { id: 'paths-latent-variables', title: 'Path analysis, measurement error, and latent variables', objectives: ['Draw a path model and identify observed and unobserved quantities.', 'Explain why measurement error can change estimated relationships.', 'Distinguish a latent construct from a directly measured score.'] },
        { id: 'cfa-identification', title: 'Confirmatory factor analysis and identification', objectives: ['Specify a measurement model and its scale constraints.', 'Ask whether distinct parameter values can generate the same observed implications.', 'Relate global model degrees of freedom to independent observed moments and free parameters, with attention to identification.'] },
        { id: 'fit-and-mediation', title: 'Estimation, fit diagnostics, and mediation', objectives: ['Inspect residuals and fit information without using one threshold as proof.', 'Distinguish SEM global-fit degrees of freedom from mixed-model fixed-effect test approximations.', 'State causal assumptions for mediation and consider plausible alternative models.'] },
        { id: 'invariance-and-growth', title: 'Measurement invariance and latent growth curves', objectives: ['Examine whether measurement meaning is comparable across groups and time.', 'Interpret growth intercepts and slopes with an explicit time origin.', 'Connect longitudinal SEM to mixed models and compare their assumptions; use lavaan for primary fits and Python for data and simulation.'] }
      ],
      resources: [
        { title: 'lavaan · official tutorial', section: 'A CFA example', url: 'https://lavaan.ugent.be/tutorial/cfa.html', focus: 'Model syntax, scale setting, and reading the fitted-model output.', skip: 'Treating fit indices as automatic acceptance rules.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'lavaan · official tutorial', section: 'Multiple groups', url: 'https://lavaan.ugent.be/tutorial/groups.html', focus: 'Equality constraints and the measurement-invariance examples.', skip: 'Partial invariance modifications until the baseline model has a scientific rationale.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'lavaan · official tutorial', section: 'Growth curves', url: 'https://lavaan.ugent.be/tutorial/growth.html', focus: 'Time scores, intercepts, slopes, and their covariance.', skip: 'Extensions beyond the basic growth example on the first pass.', minutes: 45, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch8', title: 'Chapter 8 · Numerical computation and optimization', hours: [45, 70], part: 'computation', prerequisites: ['ch3', 'ch4', 'ch6'],
      summary: 'A mathematically valid expression can be a poor numerical algorithm. Learn to diagnose arithmetic limits, ill-conditioned problems, and optimization failures before trusting fitted results.',
      sections: [
        { id: 'floating-point-stability', title: 'Floating point, conditioning, and stable matrix solves', objectives: ['Explain rounding and cancellation using small calculations.', 'Distinguish a sensitive problem from an unstable algorithm.', 'Solve a system directly rather than forming an unnecessary matrix inverse.'] },
        { id: 'numerical-calculus', title: 'Numerical differentiation and integration', objectives: ['Balance approximation error with rounding error in a finite difference.', 'Compare an integral approximation against a known example.', 'Report an accuracy check rather than treating extra decimal places as evidence.'] },
        { id: 'optimization-algorithms', title: 'Convexity, gradient descent, SGD, and Newton’s method', objectives: ['Explain what convexity does and does not guarantee.', 'Compare gradient steps, noisy gradient steps, and curvature-based steps.', 'Inspect learning rates, stopping rules, and failed convergence.'] },
        { id: 'constraints-information', title: 'Constraints, Lagrange multipliers, entropy, cross-entropy, and KL divergence', objectives: ['Interpret a constraint before building its optimization expression.', 'Connect probability-based objectives to prediction and information.', 'Check domains, signs, and numerical stability before minimizing an objective.'] }
      ],
      resources: [
        { title: 'Convex Optimization · Boyd and Vandenberghe, lecture slides updated 2023', section: 'Slide chapter 3 · Convex functions', url: 'https://web.stanford.edu/~boyd/cvxbook/bv_cvxslides.pdf', focus: 'The geometric definition and elementary examples; then connect them to a loss function.', skip: 'Conjugates and advanced composition rules on the first pass.', minutes: 75, required: false, verified: '2026-11-30' },
        { title: 'Mathematics for Machine Learning · 2020', section: 'Source Chapter 7 · Continuous Optimization', url: 'https://mml-book.github.io/', focus: 'Gradient-based optimization and constraints; use the author-hosted book link.', skip: 'Proof details until you have plotted a simple objective and tested an update.', minutes: 90, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch9', title: 'Chapter 9 · Classical machine learning', hours: [80, 120], part: 'computation', prerequisites: ['ch7', 'ch8'],
      summary: 'Build fair predictive comparisons around a research question and a realistic future-use setting. Start with baselines, keep preprocessing inside validation, and investigate errors rather than reporting one favorable score.',
      sections: [
        { id: 'neighbors-and-baselines', title: 'Baselines and nearest neighbors', objectives: ['Choose a simple reference prediction and a relevant metric.', 'Explain distance and how feature scale changes neighbors.', 'Compare training fit with performance on genuinely new units.'] },
        { id: 'trees-and-ensembles', title: 'Decision trees, random forests, and boosting', objectives: ['Follow one tree split and explain the loss it improves.', 'Distinguish averaging randomized trees from sequential boosting.', 'Inspect complexity, instability, and interactions with data size.'] },
        { id: 'svm-and-kernels', title: 'Support vector machines and kernels', objectives: ['Interpret a margin geometrically.', 'Explain a kernel as a way to compare inputs in a feature representation.', 'Tune complexity using held-out resampling rather than the final test set.'] },
        { id: 'clustering-reduction', title: 'Clustering and dimensionality reduction', objectives: ['Describe the similarity assumptions behind a clustering result.', 'Compare PCA and other low-dimensional representations.', 'Separate an exploratory grouping from an independently validated scientific category.'] },
        { id: 'pipelines-and-tuning', title: 'Preprocessing pipelines, hyperparameters, and data leakage', objectives: ['Fit preprocessing only on each training partition.', 'Keep identical saved data and split identifiers in Python and R.', 'Find leakage through repeated people, future information, feature selection, and tuning.'] },
        { id: 'evaluation-calibration-errors', title: 'Metrics, class imbalance, calibration, and error analysis', objectives: ['Match a metric and threshold to the actual decision problem.', 'Distinguish ranking performance from calibrated probabilities.', 'Compare subgroups and error patterns, record uncertainty, and reproduce the final comparison.'] }
      ],
      resources: [
        { title: 'An Introduction to Statistical Learning · Python edition, 2023', section: 'Source Chapter 8 lab · Tree-Based Methods', url: 'https://islp.readthedocs.io/en/latest/labs/Ch08-baggboost-lab.html', focus: 'Tree fitting, bagging, random forests, and boosting; compare with the same saved split.', skip: 'Tuning many settings before establishing a baseline.', minutes: 120, required: false, verified: '2026-11-30' },
        { title: 'tidymodels · Get Started', section: 'Tune model parameters', url: 'https://www.tidymodels.org/start/tuning/', focus: 'Separate model selection from final evaluation and record the chosen settings.', skip: 'Parallel-computing setup until the small example works.', minutes: 75, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch10', title: 'Chapter 10 · Computational and Bayesian statistics', hours: [70, 105], part: 'computation', prerequisites: ['ch5', 'ch6', 'ch8'],
      summary: 'Use computation to approximate quantities that are difficult to calculate directly. Distinguish uncertainty in the scientific model from error caused by a finite or poorly mixing simulation.',
      sections: [
        { id: 'monte-carlo-importance', title: 'Monte Carlo integration and importance sampling', objectives: ['Approximate an expectation with simulated draws.', 'Separate Monte Carlo error from posterior or sampling uncertainty.', 'Inspect importance weights and explain why a few dominant weights cause trouble.'] },
        { id: 'markov-chains-mcmc', title: 'Markov chains and MCMC', objectives: ['Describe a transition rule and a stationary distribution.', 'Explain why dependent draws can still estimate an expectation.', 'Inspect multiple chains instead of treating one plausible trace as proof.'] },
        { id: 'hamiltonian-monte-carlo', title: 'Introductory Hamiltonian Monte Carlo', objectives: ['Explain the role of gradients and auxiliary momentum conceptually.', 'Connect geometry to efficient movement through a posterior.', 'Investigate divergences and parameterization before increasing iterations.'] },
        { id: 'hierarchical-models', title: 'Hierarchical models and predictive checks', objectives: ['Explain partial pooling as shared information across related groups.', 'Use prior predictive checks to examine implications before conditioning on data.', 'Use posterior predictive checks to investigate model limitations rather than prove the model true.'] },
        { id: 'sampling-diagnostics', title: 'Effective sample size and sampling diagnostics', objectives: ['Distinguish the number of saved draws from their effective information.', 'Inspect convergence, tail behavior, and Monte Carlo precision.', 'Record diagnostics alongside posterior summaries and sensitivity analyses.'] },
        { id: 'em-and-variational', title: 'Expectation-maximization and variational inference', objectives: ['Describe alternating latent-data and parameter updates in EM.', 'Explain variational inference as an approximation chosen by optimization.', 'Compare approximations against simulation or a small known solution.'] }
      ],
      resources: [
        { title: 'PyMC · stable documentation', section: 'Prior and Posterior Predictive Checks', url: 'https://www.pymc.io/projects/docs/en/stable/learn/core_notebooks/posterior_predictive.html', focus: 'Simulate the observable consequences of priors and fitted models, then compare with scientific expectations.', skip: 'Copying a library call without explaining what is being sampled.', minutes: 90, required: false, verified: '2026-11-30' },
        { title: 'Probabilistic Machine Learning: Advanced Topics · Murphy, MIT Press 2023', section: 'Author companion page · Short table of contents and freely linked draft', url: 'https://probml.github.io/pml-book/book2.html', focus: 'Use the contents to locate the current inference topic; detailed chapter assignments will be chosen when this week is prepared.', skip: 'Reading the entire book in sequence. This is an optional reference map, not an assigned chapter.', minutes: 20, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch11', title: 'Chapter 11 · Deep learning', hours: [70, 100], part: 'computation', prerequisites: ['ch3', 'ch4', 'ch8', 'ch9'],
      summary: 'Understand a network as a differentiable computation, then investigate whether it improves a meaningful baseline. Python and PyTorch carry the main implementation; R supports selected summaries and evaluation.',
      sections: [
        { id: 'graphs-autodiff', title: 'Computational graphs and automatic differentiation', objectives: ['Draw intermediate calculations as a graph.', 'Trace a derivative through the graph using the chain rule.', 'Compare automatic differentiation with a numerical gradient check.'] },
        { id: 'networks-backprop', title: 'Neural networks and backpropagation', objectives: ['Follow shapes and parameters through a small network.', 'Explain backpropagation as an efficient derivative calculation.', 'Implement and inspect one training step in PyTorch.'] },
        { id: 'initialization-training', title: 'Initialization, optimization, and regularization', objectives: ['Track losses and gradients during training.', 'Investigate poor scaling, exploding or vanishing gradients, and overfitting.', 'Compare initialization and regularization choices on a fixed split.'] },
        { id: 'convolution', title: 'Convolutional networks', objectives: ['Explain local receptive fields and shared weights.', 'Calculate output dimensions in a small convolution.', 'Investigate whether image structure supports the chosen architecture.'] },
        { id: 'embeddings-attention', title: 'Embeddings, attention, and transformer fundamentals', objectives: ['Interpret an embedding as a learned vector representation.', 'Work a small attention example after defining its matrices and dimensions.', 'Explain the main transformer components and their computational costs.'] },
        { id: 'deep-learning-diagnosis', title: 'Baselines, learning curves, and failure diagnosis', objectives: ['Compare simpler models under the same evaluation design.', 'Use learning curves and error examples to choose the next investigation.', 'Report reproducibility limits and distinguish predictive usefulness from causal explanation.'] }
      ],
      resources: [
        { title: 'Dive into Deep Learning · current online PyTorch edition', section: 'Source §1.5 · Automatic Differentiation (numbering at verification)', url: 'https://d2l.ai/chapter_preliminaries/autograd.html', focus: 'Tracking a scalar computation and obtaining derivatives; select the PyTorch tab.', skip: 'Other framework implementations on the first pass.', minutes: 60, required: false, verified: '2026-11-30' },
        { title: 'Dive into Deep Learning · current online PyTorch edition', section: 'Source §4.3 · Backpropagation (numbering at verification)', url: 'https://d2l.ai/chapter_multilayer-perceptrons/backprop.html', focus: 'Forward calculations, intermediate values, and the backward derivative calculation in a small network.', skip: 'Advanced architectures until the graph and each derivative are understood.', minutes: 75, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch12', title: 'Chapter 12 · Learning theory and advanced statistical mathematics', hours: [40, 60], part: 'computation', prerequisites: ['ch5', 'ch6', 'ch9'],
      summary: 'Connect practical generalization questions to mathematical bounds and large-sample approximations. Keep assumptions visible and investigate cases where an approximation offers poor guidance.',
      sections: [
        { id: 'risk-and-generalization', title: 'Empirical risk, population risk, and bias–variance reasoning', objectives: ['Distinguish average loss on observed data from expected loss in the target population.', 'Explain how selection and distribution shift affect generalization.', 'Use bias–variance reasoning without assuming one decomposition applies to every loss.'] },
        { id: 'concentration-pac-vc', title: 'Concentration inequalities, PAC ideas, and VC dimension', objectives: ['Read a probability bound as a conditional claim with assumptions.', 'Explain the purpose of uniform control over a model class.', 'Distinguish a useful conceptual guarantee from a tight numerical prediction.'] },
        { id: 'asymptotics-information-delta', title: 'Asymptotic normality, Fisher information, and the delta method', objectives: ['Describe the repeated-sample limit behind an asymptotic approximation.', 'Connect information to local likelihood curvature under regularity conditions.', 'Propagate uncertainty through a smooth transformation and investigate small-sample, boundary, and weak-identification failures.'] }
      ],
      resources: [
        { title: 'Stanford CS229 · Andrew Ng lecture notes, summer 2023 copy', section: 'Part VI · Learning Theory; §1 Bias/variance tradeoff', url: 'https://cs229.stanford.edu/summer2023/cs229-notes4.pdf', focus: 'Begin with the bias–variance discussion; then translate the later generalization statements into words and assumptions.', skip: 'Formal proofs until all notation in the statement has been unpacked.', minutes: 90, required: false, verified: '2026-11-30' }
      ]
    },
    {
      id: 'ch13', title: 'Chapter 13 · Research capstone', hours: [70, 110], part: 'capstone', prerequisites: ['ch6', 'ch7', 'ch9'],
      summary: 'Produce one focused, reproducible investigation. Use advanced modules when the question needs them; a complicated model is not a required outcome. The final claim must be supported by the design and evidence.',
      sections: [
        { id: 'question-and-design', title: 'Research question, estimand, and study design', objectives: ['State the quantity of interest, target population, and independent unit.', 'Explain available design constraints and identify competing explanations.', 'Separate exploratory decisions from confirmatory plans and preregister when appropriate.'] },
        { id: 'data-and-baselines', title: 'Data preparation, measurement, and baselines', objectives: ['Document variable definitions, missingness, exclusions, and data provenance.', 'Evaluate reliability, validity, and selection.', 'Produce a reproducible descriptive analysis and baseline model.'] },
        { id: 'model-comparisons', title: 'Model comparisons and uncertainty', objectives: ['Choose models and evaluation criteria that answer the research question.', 'Preserve split identifiers and compare models fairly.', 'Report uncertainty using procedures matched to the design.'] },
        { id: 'diagnostics-sensitivity', title: 'Diagnostics, sensitivity analyses, and computational checks', objectives: ['Investigate model assumptions and numerical or sampling failures.', 'Assess sensitivity to plausible modeling and missing-data choices.', 'Record computational cost and limitations rather than hiding failed analyses.'] },
        { id: 'interpretation-report', title: 'Written interpretation and transparent reporting', objectives: ['Distinguish effect size, uncertainty, practical importance, and causal scope.', 'Discuss external validity and generalizability.', 'Write the strongest claim the evidence supports and identify what remains unknown.'] },
        { id: 'second-language-reproduction', title: 'Reproduction in the second language', objectives: ['Reproduce a central calculation using the same data and analysis choices.', 'Explain differences caused by defaults, estimators, reference levels, or random draws.', 'Package public reproducibility files while keeping private research data and learning records separate.'] }
      ],
      resources: [
        { title: 'tidymodels · Get Started', section: 'A predictive modeling case study', url: 'https://www.tidymodels.org/start/case-study/', focus: 'The sequence from data splitting through model selection and final testing; adapt the design to your own independent units.', skip: 'Treating the example’s predictive workflow as sufficient for a causal study.', minutes: 90, required: false, verified: '2026-11-30' }
      ]
    }
  ],
  weeks: [
    { id: 1, title: 'Mean, variance, and your first paired analysis', chapter: 'ch1', lessonIds: ['mean-variance-start', 'python-r-data', 'median-plots', 'variance-sd', 'transformations', 'paired-analysis'], hours: 15, summary: 'The active installment: observations and notation, center and spread, plots, Python and R, practice, and a review handoff. Take longer whenever useful.' },
    { id: 2, title: 'Working with real data tables', chapter: 'ch1', lessonIds: [], sectionIds: ['data-in-code', 'missing-and-outliers'], hours: 15, summary: 'Planned: indexing, simple functions, missing values, distribution plots, and explicit data-cleaning choices.' },
    { id: 3, title: 'Measurement and sampling judgment', chapter: 'ch1', lessonIds: [], sectionIds: ['sampling-and-measurement'], hours: 15, summary: 'Planned: independent units, sampling bias, reliability, validity, and a short descriptive report with targeted review.' },
    { id: 4, title: 'Functions and rates of change', chapter: 'ch2', lessonIds: [], sectionIds: ['algebra-and-functions', 'limits-and-derivatives'], hours: 15, summary: 'Planned: arithmetic as needed, graphs, exponentials, logarithms, limits, and a derivative from nearby values.' },
    { id: 5, title: 'Rules, accumulation, and approximation', chapter: 'ch2', lessonIds: [], sectionIds: ['derivative-rules', 'integration-and-taylor'], hours: 15, summary: 'Planned: product and chain rules, integrals, Taylor approximations, and translations into code.' },
    { id: 6, title: 'Vectors and matrix arithmetic', chapter: 'ch3', lessonIds: [], sectionIds: ['vectors-and-matrices'], hours: 15, summary: 'Planned: shapes, dimensions, multiplication, and Python/R array conventions.' },
    { id: 7, title: 'Systems and geometry', chapter: 'ch3', lessonIds: [], sectionIds: ['systems-and-geometry', 'subspaces-and-projections'], hours: 15, summary: 'Planned: linear systems, dot products, norms, bases, rank, and projection diagrams.' },
    { id: 8, title: 'Eigenvectors and covariance geometry', chapter: 'ch3', lessonIds: [], sectionIds: ['eigenvalues-and-psd'], hours: 15, summary: 'Planned: preserved directions, stretching, and positive semidefinite matrices.' },
    { id: 9, title: 'SVD, least squares, and PCA', chapter: 'ch3', lessonIds: [], sectionIds: ['svd-least-squares-pca'], hours: 15, summary: 'Planned: decompositions, data projection, and the consequences of scaling.' },
    { id: 10, title: 'Partial derivatives and gradients', chapter: 'ch4', lessonIds: [], sectionIds: ['partial-derivatives-gradients'], hours: 15, summary: 'Planned: response surfaces, coordinate changes, and gradient dimensions.' },
    { id: 11, title: 'Curvature and regression derivatives', chapter: 'ch4', lessonIds: [], sectionIds: ['jacobians-hessians', 'matrix-calculus-objectives'], hours: 15, summary: 'Planned: Jacobians, Hessians, chain rules, matrix calculus, and numerical checks.' },
    { id: 12, title: 'Integration in several dimensions', chapter: 'ch4', lessonIds: [], sectionIds: ['multiple-integrals'], hours: 15, summary: 'Planned: regions, changes of variables, and review. Consider the optional differential-equations module after this point.' },
    { id: 13, title: 'Events and counting', chapter: 'ch5', lessonIds: [], sectionIds: ['events-and-counting'], hours: 15, summary: 'Planned: sample spaces, event probabilities, and simulation checks.' },
    { id: 14, title: 'Conditioning and Bayes’ rule', chapter: 'ch5', lessonIds: [], sectionIds: ['conditioning-and-bayes'], hours: 15, summary: 'Planned: frequency tables, base rates, independence, and probability updates.' },
    { id: 15, title: 'Random variables and distributions', chapter: 'ch5', lessonIds: [], sectionIds: ['random-variables-distributions'], hours: 15, summary: 'Planned: discrete, continuous, joint, marginal, and conditional distributions.' },
    { id: 16, title: 'Expected values and dependence', chapter: 'ch5', lessonIds: [], sectionIds: ['expectation-and-covariance'], hours: 15, summary: 'Planned: expectation, variance, covariance, and conditional expectation.' },
    { id: 17, title: 'Averages across repeated samples', chapter: 'ch5', lessonIds: [], sectionIds: ['lln-clt-simulation'], hours: 15, summary: 'Planned: law of large numbers, central limit theorem, assumptions, and paired simulation.' },
    { id: 18, title: 'Estimators and sampling uncertainty', chapter: 'ch6', lessonIds: [], sectionIds: ['estimation-and-sampling'], hours: 15, summary: 'Planned: parameters, estimates, sampling distributions, standard errors, bias, variance, and consistency.' },
    { id: 19, title: 'Likelihood and estimation', chapter: 'ch6', lessonIds: [], sectionIds: ['likelihood-and-mle'], hours: 15, summary: 'Planned: likelihood curves and maximum likelihood with explicit assumptions.' },
    { id: 20, title: 'Intervals, tests, and effect sizes', chapter: 'ch6', lessonIds: [], sectionIds: ['intervals-tests-effects'], hours: 15, summary: 'Planned: confidence intervals, p-values, uncertainty, and practical importance.' },
    { id: 21, title: 'Planning informative studies', chapter: 'ch6', lessonIds: [], sectionIds: ['design-power-multiplicity'], hours: 15, summary: 'Planned: power, sample size, precision, multiplicity, and confirmatory decisions.' },
    { id: 22, title: 'Resampling and Bayesian beginnings', chapter: 'ch6', lessonIds: [], sectionIds: ['resampling-bayes-df'], hours: 15, summary: 'Planned: bootstrap, permutation tests, prior-to-posterior reasoning, degrees of freedom, and review.' },
    { id: 23, title: 'Linear regression', chapter: 'ch7', lessonIds: [], sectionIds: ['linear-regression'], hours: 15, summary: 'Planned: coefficients, residuals, reference levels, and paired fits.' },
    { id: 24, title: 'Logistic regression and GLMs', chapter: 'ch7', lessonIds: [], sectionIds: ['logistic-glm'], hours: 15, summary: 'Planned: outcome distributions, link functions, odds, and probabilities.' },
    { id: 25, title: 'Interactions and model diagnosis', chapter: 'ch7', lessonIds: [], sectionIds: ['interactions-diagnostics'], hours: 15, summary: 'Planned: nonlinearity, collinearity, residuals, and influence.' },
    { id: 26, title: 'Experiments and causal interpretation', chapter: 'ch7', lessonIds: [], sectionIds: ['experiments-confounding'], hours: 15, summary: 'Planned: randomization, confounding diagrams, assignment, attrition, and causal limits.' },
    { id: 27, title: 'Validation and regularization', chapter: 'ch7', lessonIds: [], sectionIds: ['validation-regularization'], hours: 15, summary: 'Planned: penalties, cross-validation, group-aware splits, and a fair final test.' },
    { id: 28, title: 'Repeated measurements', chapter: 'ch7a', lessonIds: [], sectionIds: ['repeated-measures'], hours: 15, summary: 'Planned: independent people, correlated rows, and within-person versus between-person effects.' },
    { id: 29, title: 'Mixed-model structure', chapter: 'ch7a', lessonIds: [], sectionIds: ['fixed-random-effects'], hours: 15, summary: 'Planned: fixed effects, random intercepts and slopes, covariance, and prediction.' },
    { id: 30, title: 'Mixed-model estimation and degrees of freedom', chapter: 'ch7a', lessonIds: [], sectionIds: ['mixed-model-estimation'], hours: 15, summary: 'Planned: ML, REML, Satterthwaite, Kenward–Roger, and R/Python inference settings.' },
    { id: 31, title: 'Dropout and mixed-model diagnostics', chapter: 'ch7a', lessonIds: [], sectionIds: ['dropout-and-diagnostics'], hours: 15, summary: 'Planned: missing visits, singular fits, convergence, sensitivity, and interpretation.' },
    { id: 32, title: 'Paths and latent constructs', chapter: 'ch7b', lessonIds: [], sectionIds: ['paths-latent-variables'], hours: 15, summary: 'Planned: path diagrams, measurement error, and latent variables.' },
    { id: 33, title: 'CFA and identification', chapter: 'ch7b', lessonIds: [], sectionIds: ['cfa-identification'], hours: 15, summary: 'Planned: factor models, scale constraints, and global model degrees of freedom.' },
    { id: 34, title: 'SEM fit and mediation', chapter: 'ch7b', lessonIds: [], sectionIds: ['fit-and-mediation'], hours: 15, summary: 'Planned: estimation, residual diagnostics, indirect effects, and causal assumptions.' },
    { id: 35, title: 'Invariance and growth', chapter: 'ch7b', lessonIds: [], sectionIds: ['invariance-and-growth'], hours: 15, summary: 'Planned: measurement across groups and time, growth curves, and mixed-model connections.' },
    { id: 36, title: 'Reliable numerical arithmetic', chapter: 'ch8', lessonIds: [], sectionIds: ['floating-point-stability'], hours: 15, summary: 'Planned: floating point, cancellation, conditioning, and stable solves.' },
    { id: 37, title: 'Numerical calculus', chapter: 'ch8', lessonIds: [], sectionIds: ['numerical-calculus'], hours: 15, summary: 'Planned: differentiation, integration, and accuracy checks.' },
    { id: 38, title: 'Optimization algorithms', chapter: 'ch8', lessonIds: [], sectionIds: ['optimization-algorithms'], hours: 15, summary: 'Planned: convexity, gradient descent, SGD, Newton’s method, and failures.' },
    { id: 39, title: 'Constraints and information objectives', chapter: 'ch8', lessonIds: [], sectionIds: ['constraints-information'], hours: 15, summary: 'Planned: Lagrange multipliers, entropy, cross-entropy, and KL divergence.' },
    { id: 40, title: 'Baselines and nearest neighbors', chapter: 'ch9', lessonIds: [], sectionIds: ['neighbors-and-baselines'], hours: 15, summary: 'Planned: useful baseline models, distance, scale, and generalization.' },
    { id: 41, title: 'Trees and ensembles', chapter: 'ch9', lessonIds: [], sectionIds: ['trees-and-ensembles'], hours: 15, summary: 'Planned: decision trees, random forests, and boosting.' },
    { id: 42, title: 'Margins and kernels', chapter: 'ch9', lessonIds: [], sectionIds: ['svm-and-kernels'], hours: 15, summary: 'Planned: support vector machines, kernel comparisons, and complexity.' },
    { id: 43, title: 'Unsupervised structure', chapter: 'ch9', lessonIds: [], sectionIds: ['clustering-reduction'], hours: 15, summary: 'Planned: clustering, dimensionality reduction, and validation of exploratory findings.' },
    { id: 44, title: 'Pipelines, tuning, and leakage', chapter: 'ch9', lessonIds: [], sectionIds: ['pipelines-and-tuning'], hours: 15, summary: 'Planned: preprocessing within folds, hyperparameter comparisons, and reproducible splits.' },
    { id: 45, title: 'Evaluation and error analysis', chapter: 'ch9', lessonIds: [], sectionIds: ['evaluation-calibration-errors'], hours: 15, summary: 'Planned: metrics, imbalance, calibration, subgroup errors, and reporting.' },
    { id: 46, title: 'Monte Carlo and importance sampling', chapter: 'ch10', lessonIds: [], sectionIds: ['monte-carlo-importance'], hours: 15, summary: 'Planned: numerical expectations, weighting, and simulation error.' },
    { id: 47, title: 'Markov chains and MCMC', chapter: 'ch10', lessonIds: [], sectionIds: ['markov-chains-mcmc'], hours: 15, summary: 'Planned: transitions, stationarity, dependence, and multiple-chain checks.' },
    { id: 48, title: 'Hamiltonian Monte Carlo', chapter: 'ch10', lessonIds: [], sectionIds: ['hamiltonian-monte-carlo'], hours: 15, summary: 'Planned: gradients, geometry, divergence diagnostics, and parameterization.' },
    { id: 49, title: 'Hierarchical Bayesian modeling', chapter: 'ch10', lessonIds: [], sectionIds: ['hierarchical-models'], hours: 15, summary: 'Planned: partial pooling and prior/posterior predictive checks.' },
    { id: 50, title: 'Sampling quality and precision', chapter: 'ch10', lessonIds: [], sectionIds: ['sampling-diagnostics'], hours: 15, summary: 'Planned: effective sample size, convergence, tail behavior, and Monte Carlo error.' },
    { id: 51, title: 'EM and variational approximation', chapter: 'ch10', lessonIds: [], sectionIds: ['em-and-variational'], hours: 15, summary: 'Planned: latent-data updates, optimization-based inference, and approximation checks.' },
    { id: 52, title: 'Graphs and automatic differentiation', chapter: 'ch11', lessonIds: [], sectionIds: ['graphs-autodiff'], hours: 15, summary: 'Planned: intermediate values, derivatives, and numerical cross-checks.' },
    { id: 53, title: 'Networks and backpropagation', chapter: 'ch11', lessonIds: [], sectionIds: ['networks-backprop'], hours: 15, summary: 'Planned: a small PyTorch network and one fully explained training step.' },
    { id: 54, title: 'Training and regularization', chapter: 'ch11', lessonIds: [], sectionIds: ['initialization-training'], hours: 15, summary: 'Planned: initialization, gradients, optimization, and overfitting.' },
    { id: 55, title: 'Convolutional networks', chapter: 'ch11', lessonIds: [], sectionIds: ['convolution'], hours: 15, summary: 'Planned: shared weights, receptive fields, dimensions, and image assumptions.' },
    { id: 56, title: 'Embeddings and attention', chapter: 'ch11', lessonIds: [], sectionIds: ['embeddings-attention'], hours: 15, summary: 'Planned: vector representations, attention, transformers, and computation.' },
    { id: 57, title: 'Diagnosing deep-learning results', chapter: 'ch11', lessonIds: [], sectionIds: ['deep-learning-diagnosis'], hours: 15, summary: 'Planned: baselines, learning curves, error inspection, and reproducible comparisons.' },
    { id: 58, title: 'Risk and generalization', chapter: 'ch12', lessonIds: [], sectionIds: ['risk-and-generalization'], hours: 15, summary: 'Planned: empirical versus population risk and bias–variance reasoning.' },
    { id: 59, title: 'Learning guarantees and their limits', chapter: 'ch12', lessonIds: [], sectionIds: ['concentration-pac-vc'], hours: 15, summary: 'Planned: concentration, PAC concepts, VC dimension, and assumptions.' },
    { id: 60, title: 'Large-sample statistical mathematics', chapter: 'ch12', lessonIds: [], sectionIds: ['asymptotics-information-delta'], hours: 15, summary: 'Planned: asymptotic normality, Fisher information, the delta method, and failure cases.' },
    { id: 61, title: 'Capstone question and design', chapter: 'ch13', lessonIds: [], sectionIds: ['question-and-design'], hours: 15, summary: 'Planned: a focused question, estimand, population, study design, and analysis plan.' },
    { id: 62, title: 'Capstone data and baselines', chapter: 'ch13', lessonIds: [], sectionIds: ['data-and-baselines'], hours: 15, summary: 'Planned: provenance, measurement, missingness, exclusions, and a reproducible baseline.' },
    { id: 63, title: 'Capstone model comparisons', chapter: 'ch13', lessonIds: [], sectionIds: ['model-comparisons'], hours: 15, summary: 'Planned: fair comparisons and uncertainty suited to the design.' },
    { id: 64, title: 'Capstone diagnostics and sensitivity', chapter: 'ch13', lessonIds: [], sectionIds: ['diagnostics-sensitivity'], hours: 15, summary: 'Planned: model, missing-data, computational, and alternative-assumption checks.' },
    { id: 65, title: 'Capstone interpretation', chapter: 'ch13', lessonIds: [], sectionIds: ['interpretation-report'], hours: 15, summary: 'Planned: written findings, practical importance, limitations, and external validity.' },
    { id: 66, title: 'Capstone reproduction and review', chapter: 'ch13', lessonIds: [], sectionIds: ['second-language-reproduction'], hours: 15, summary: 'Planned: a central result reproduced in the second language, transparent files, and final discussion.' }
  ],
  glossary: [
    { id: 'observation', term: 'Observation', definition: 'One recorded measurement or row. Five visits by one person can produce five observations without producing five independent people.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'independent-unit', term: 'Independent research unit', definition: 'The person, group, or other unit supplying independent information under the study model. It need not be the same thing as a row.', lesson: 'mean-variance-start', chapter: 'ch7a' },
    { id: 'variable', term: 'Variable', definition: 'A characteristic that can take different values, such as response time. The number 4 is a particular value; the variable can have other values.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'mathematical-variable', term: 'Mathematical variable', definition: 'A symbol representing a quantity in a mathematical statement. Its meaning and allowed values come from the problem, not from computer memory.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'programming-variable', term: 'Programming variable', definition: 'A name used to refer to a value or object in a program. Assignment stores or binds a value; it is not the same operation as asserting a mathematical equality.', lesson: 'python-r-data', chapter: 'ch1' },
    { id: 'population', term: 'Population', definition: 'The full set of units or outcomes a research question concerns. A target population must be named before generalizing.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'sample', term: 'Sample', definition: 'The observed subset used in an analysis. Being a subset does not guarantee that it represents the population well.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'numerical-data', term: 'Numerical data', definition: 'Values for which magnitude has a quantitative meaning, such as seconds. A numerical-looking identifier can still be categorical.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'categorical-data', term: 'Categorical data', definition: 'Values naming categories, such as treatment group. Taking an arithmetic average of arbitrary category codes usually has no scientific meaning.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'mean', term: 'Mean', definition: 'The total of the recorded values divided by their count. It summarizes a balance point and is sensitive to extreme values.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'median', term: 'Median', definition: 'The middle value after sorting; for an even count, the average of the two middle values. It depends on ordered position rather than the exact size of the most extreme value.', lesson: 'median-plots', chapter: 'ch1' },
    { id: 'deviation', term: 'Deviation from the mean', definition: 'A recorded value minus the mean. Negative means below the mean, positive means above it, and the units match the original measurement.', lesson: 'variance-sd', chapter: 'ch1' },
    { id: 'sample-variance', term: 'Sample variance', definition: 'The sum of squared deviations from the sample mean divided by one less than the count. It has squared measurement units and requires at least two values.', lesson: 'variance-sd', chapter: 'ch1' },
    { id: 'standard-deviation', term: 'Standard deviation (SD)', definition: 'The nonnegative square root of variance. It describes spread among values in the original units. It is not the uncertainty of a mean.', lesson: 'variance-sd', chapter: 'ch1' },
    { id: 'standard-error', term: 'Standard error (SE)', definition: 'The standard deviation of an estimator’s sampling distribution, usually estimated from data. It describes how an estimate would vary across repetitions of a study, not how spread out individual observations are.', chapter: 'ch6' },
    { id: 'subscript', term: 'Subscript', definition: 'A small label written below a symbol, such as the 1 in x₁, read “x sub one.” Here it identifies a recorded value, not multiplication.', lesson: 'mean-variance-start', chapter: 'ch1' },
    { id: 'summation', term: 'Summation sign', definition: 'The capital Greek letter sigma, written Σ, asks you to add a specified sequence of terms. Its start, end, and index must be defined before calculation.', lesson: 'variance-sd', chapter: 'ch1' },
    { id: 'outlier', term: 'Outlier', definition: 'A value unusual relative to the other values or the assumed model. It invites investigation; it is not automatically an error or a reason for deletion.', lesson: 'median-plots', chapter: 'ch1' },
    { id: 'missing-value', term: 'Missing value', definition: 'A value that was not recorded or is unavailable. It is not the same as zero. Analysis choices must state how missing values are handled.', lesson: 'paired-analysis', chapter: 'ch1' },
    { id: 'parameter', term: 'Parameter', definition: 'A numerical feature of a population or model, such as a population mean. It may be unknown even when a sample estimate is available.', chapter: 'ch6' },
    { id: 'estimator', term: 'Estimator', definition: 'A rule for calculating an estimate from data. Before the data are observed, its output can vary from sample to sample.', chapter: 'ch6' },
    { id: 'estimate', term: 'Estimate', definition: 'The particular numerical result obtained by applying an estimator to observed data. A sample mean of 5 seconds is an estimate, not proof that a population mean equals 5 seconds.', chapter: 'ch6' },
    { id: 'probability', term: 'Probability', definition: 'A measure of uncertainty over possible outcomes under a specified model. When calculating data probabilities, the model’s parameter values are held fixed.', chapter: 'ch5' },
    { id: 'likelihood', term: 'Likelihood', definition: 'The probability or density of the observed data considered as a function of parameter values. The observed data are fixed. Likelihood alone is not a probability distribution over parameters.', chapter: 'ch6' },
    { id: 'association', term: 'Association', definition: 'A pattern in how variables vary together. It can help describe data but does not by itself show what an intervention would change.', chapter: 'ch7' },
    { id: 'prediction', term: 'Prediction', definition: 'Using available information to estimate an unknown or future outcome. Predictive usefulness must be checked on data representing the intended use setting.', chapter: 'ch9' },
    { id: 'causation', term: 'Causation', definition: 'A claim about how an outcome would change under an intervention, compared with an alternative. Such claims require design or assumptions beyond an observed association.', chapter: 'ch7' },
    { id: 'statistical-significance', term: 'Statistical significance', definition: 'A result meeting a chosen testing threshold under stated assumptions. It does not establish a large effect, a useful effect, or a causal effect.', chapter: 'ch6' },
    { id: 'practical-importance', term: 'Practical importance', definition: 'Whether an effect is large or consequential enough for the scientific or real-world question. It depends on units, context, costs, and uncertainty.', chapter: 'ch6' },
    { id: 'training-fit', term: 'Fit to observed data', definition: 'How closely a model matches the data used to develop it. Flexible models can fit these data very well while performing poorly on new units.', chapter: 'ch9' },
    { id: 'generalization', term: 'Generalization', definition: 'How well a result or predictive model applies beyond the data used to obtain it. Sampling, distribution shifts, and evaluation design determine which extension is credible.', chapter: 'ch12' },
    { id: 'reliability', term: 'Measurement reliability', definition: 'Consistency of a measurement under relevant repetitions. A measure can be consistently wrong for the construct of interest.', chapter: 'ch1' },
    { id: 'validity', term: 'Measurement validity', definition: 'The degree to which a measurement supports its intended interpretation in context. Reliability alone does not establish validity.', chapter: 'ch1' },
    { id: 'confounding', term: 'Confounding', definition: 'A situation where the exposure–outcome association mixes the effect of interest with other causes, so the association does not isolate the causal comparison.', chapter: 'ch7' },
    { id: 'sensitivity-analysis', term: 'Sensitivity analysis', definition: 'A planned examination of how conclusions change under plausible alternative assumptions or analysis choices.', chapter: 'ch13' },
    { id: 'degrees-of-freedom', term: 'Degrees of freedom', definition: 'A context-dependent measure of unrestricted variation or a distributional approximation. The sample-variance constraint, SEM global fit, and mixed-model test approximations are distinct uses.', chapter: 'ch6' },
    { id: 'within-between', term: 'Within-person versus between-person effects', definition: 'A within-person comparison asks how a person differs across occasions. A between-person comparison asks how different people differ. The two relationships need not agree.', chapter: 'ch7a' },
    { id: 'sem-global-df', term: 'SEM global-fit degrees of freedom', definition: 'For an identified model, the difference between the independent modeled sample moments and the number of free parameters, subject to the model’s setup. This is not a Satterthwaite or Kenward–Roger denominator approximation.', chapter: 'ch7b' },
    { id: 'data-leakage', term: 'Data leakage', definition: 'Information used during model development that would not legitimately be available when predicting new cases. It can make evaluation misleadingly favorable.', chapter: 'ch9' },
    { id: 'calibration', term: 'Calibration', definition: 'Agreement between predicted probabilities and outcome frequencies in relevant groups of predictions. Good ranking alone does not guarantee calibration.', chapter: 'ch9' },
    { id: 'effective-sample-size', term: 'Effective sample size', definition: 'A measure of information relative to an idealized independent sample. For MCMC it concerns dependent draws; it is not automatically the number of independent research participants.', chapter: 'ch10' }
  ]
};
