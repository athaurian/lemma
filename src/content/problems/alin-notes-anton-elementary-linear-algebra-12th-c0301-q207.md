---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 207
question_label: "5.4 Exercise T2"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q207.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 343 / book p. 329)"
rubric_files: []
references:
  - kind: figure
    label: "Figure Ex-13"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 342
    excerpt: "FIGURE Ex-13. Parallel LRC circuit with capacitor $C$, resistor $R$, and inductor $L$."
has_diagram: false
has_illegible: false
---

## Problem

T2. It is shown in electrical circuit theory that for the $LRC$ circuit in Figure Ex-13 the current $I$ in amperes (A) through the inductor and the voltage drop $V$ in volts (V) across the capacitor satisfy the system of differential equations
$$\frac{dI}{dt} = \frac{V}{L}, \qquad \frac{dV}{dt} = -\frac{I}{C} - \frac{V}{RC}$$
where the derivatives are with respect to the time $t$. Find $I$ and $V$ as functions of $t$ if $L = 0.5$ H, $C = 0.2$ F, $R = 2\ \Omega$, and the initial values of $V$ and $I$ are $V(0) = 1$ V and $I(0) = 2$ A.

## Hint

Substitute the numerical values to get a $2 \times 2$ system with complex eigenvalues, then fit the two constants to the initial values.

## Solution

With $L = 0.5$, $C = 0.2$, and $R = 2$ the system is
$$\begin{bmatrix} I' \\ V' \end{bmatrix} = \begin{bmatrix} 0 & 1/L \\ -1/C & -1/(RC) \end{bmatrix}\begin{bmatrix} I \\ V \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -5 & -5/2 \end{bmatrix}\begin{bmatrix} I \\ V \end{bmatrix}.$$

The characteristic polynomial of $A = \begin{bmatrix} 0 & 2 \\ -5 & -5/2 \end{bmatrix}$ is
$$\lambda^2 + \frac{5}{2}\lambda + 10,$$
so the eigenvalues are
$$\lambda = -\frac{5}{4} \pm i\frac{3\sqrt{15}}{4}.$$
Write $\alpha = -5/4$ and $\beta = 3\sqrt{15}/4$.

An eigenvector for $\alpha + i\beta$ is $\begin{bmatrix} 2 \\ \alpha + i\beta \end{bmatrix}$. Taking real and imaginary parts of $e^{(\alpha + i\beta)t}\begin{bmatrix} 2 \\ \alpha + i\beta \end{bmatrix}$ gives the real general solution
$$\begin{bmatrix} I \\ V \end{bmatrix} = c_1 e^{\alpha t}\begin{bmatrix} 2\cos \beta t \\ \alpha\cos \beta t - \beta\sin \beta t \end{bmatrix} + c_2 e^{\alpha t}\begin{bmatrix} 2\sin \beta t \\ \alpha\sin \beta t + \beta\cos \beta t \end{bmatrix}.$$

The initial conditions give
$$I(0) = 2c_1 = 2, \qquad V(0) = \alpha c_1 + \beta c_2 = 1,$$
so $c_1 = 1$ and $c_2 = \frac{1 - \alpha}{\beta} = \frac{9/4}{3\sqrt{15}/4} = \frac{\sqrt{15}}{5}$.

Therefore
$$I(t) = e^{-5t/4}\left( 2\cos\frac{3\sqrt{15}}{4}t + \frac{2\sqrt{15}}{5}\sin\frac{3\sqrt{15}}{4}t \right),$$
$$V(t) = e^{-5t/4}\left( \cos\frac{3\sqrt{15}}{4}t - \sqrt{15}\sin\frac{3\sqrt{15}}{4}t \right).$$
