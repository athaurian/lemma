---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Consider a system of differential equations $\mathbf{y}' = A\mathbf{y}$, where $A$ is a $2 \times 2$ matrix. For what values of $a_{11}, a_{12}, a_{21}, a_{22}$ do the component solutions $y_1(t), y_2(t)$ tend to zero as $t \to \infty$? In particular, what must be true about the determinant and the trace of $A$ for this to happen?

## Hint

The solutions are $\mathbf{y}(t) = e^{tA}\mathbf{y}(0)$, so decay for every initial condition is decided by the real parts of the eigenvalues. The eigenvalues are the roots of $\lambda^2 - \tau\lambda + \delta = 0$, where $\tau$ is the trace and $\delta$ the determinant.

## Solution

Write
$$A = \begin{bmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{bmatrix}, \qquad \tau = \mathrm{tr}(A) = a_{11} + a_{22}, \qquad \delta = \det(A) = a_{11}a_{22} - a_{12}a_{21}.$$
Every solution is $\mathbf{y}(t) = e^{tA}\mathbf{y}(0)$, and each component comes from $e^{\lambda t}$ (or $te^{\lambda t}$ when $\lambda$ is repeated) for the eigenvalues $\lambda$ of $A$. Hence the component solutions tend to zero as $t \to \infty$ for every initial condition exactly when every eigenvalue of $A$ has negative real part.

The eigenvalues are the roots of
$$\lambda^2 - \tau\lambda + \delta = 0.$$

Claim: both roots have negative real part exactly when
$$\tau < 0 \qquad \text{and} \qquad \delta > 0.$$

Necessity: if the roots have negative real part, then $\tau = \lambda_1 + \lambda_2 < 0$. For real roots $\delta = \lambda_1\lambda_2 > 0$, and for a complex conjugate pair $\lambda = \alpha \pm i\beta$ with $\alpha < 0$, $\delta = \alpha^2 + \beta^2 > 0$.

Sufficiency: suppose $\tau < 0$ and $\delta > 0$. If $\tau^2 - 4\delta \ge 0$, the roots are real, their sum $\tau$ is negative and their product $\delta$ is positive, so both are negative. If $\tau^2 - 4\delta < 0$, the roots are a complex conjugate pair with real part $\tau/2 < 0$. In both cases every eigenvalue has negative real part.

Conversely, if $\delta < 0$ one root is positive, if $\delta = 0$ there is a zero eigenvalue (with a constant nonzero eigenvector solution that does not decay), and if $\delta > 0$ and $\tau \ge 0$ both roots have real part at least $0$. So no solution decays in those cases.

Therefore the component solutions tend to zero for all initial conditions precisely when the entries satisfy
$$a_{11} + a_{22} < 0 \qquad \text{and} \qquad a_{11}a_{22} - a_{12}a_{21} > 0,$$
that is, when
$$\mathrm{tr}(A) < 0 \qquad \text{and} \qquad \det(A) > 0.$$