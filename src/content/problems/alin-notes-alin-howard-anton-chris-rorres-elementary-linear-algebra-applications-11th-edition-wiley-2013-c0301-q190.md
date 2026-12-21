---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 19
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q190.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 346 / book p. 332)"
rubric_files: []
references:
  - kind: figure
    label: "Figure Ex-13"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 345
has_diagram: false
---

## Problem

T2. It is shown in electrical circuit theory that for the LRC circuit in Figure Ex-13 the current $I$ in amperes (A) through the inductor and the voltage drop $V$ in volts (V) across the capacitor satisfy the system of differential equations
$$\frac{dI}{dt} = \frac{V}{L}, \qquad \frac{dV}{dt} = -\frac{I}{C} - \frac{V}{RC}$$
where the derivatives are with respect to the time $t$. Find $I$ and $V$ as functions of $t$ if $L = 0.5$ H, $C = 0.2$ F, $R = 2$ $\Omega$, and the initial values of $V$ and $I$ are $V(0) = 1$ V and $I(0) = 2$ A.

## Hint

Substitute the numerical values to get a $2 \times 2$ constant-coefficient system, then find the eigenvalues of its coefficient matrix. They form a complex conjugate pair, so the solutions are damped oscillations.

## Solution

With $L = 0.5$, $C = 0.2$, and $R = 2$,
$$\frac{1}{L} = 2, \qquad \frac{1}{C} = 5, \qquad \frac{1}{RC} = \frac{1}{2 \cdot 0.2} = \frac{5}{2},$$
so the system becomes
$$\frac{dI}{dt} = 2V, \qquad \frac{dV}{dt} = -5I - \frac{5}{2}V.$$
In matrix form, with $\mathbf{z} = \begin{bmatrix} I \\ V \end{bmatrix}$,
$$\mathbf{z}' = A\mathbf{z}, \qquad A = \begin{bmatrix} 0 & 2 \\ -5 & -5/2 \end{bmatrix}.$$
The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -2 \\ 5 & \lambda + 5/2 \end{vmatrix} = \lambda\left(\lambda + \frac{5}{2}\right) + 10 = \lambda^2 + \frac{5}{2}\lambda + 10,$$
with roots
$$\lambda = \frac{-5/2 \pm \sqrt{25/4 - 40}}{2} = -\frac{5}{4} \pm \frac{3\sqrt{15}}{4}i.$$
Write $\omega = \frac{3\sqrt{15}}{4}$, so the eigenvalues are $-\frac{5}{4} \pm i\omega$.

To find $V$, differentiate the second equation and use $dI/dt = 2V$:
$$V'' = -5I' - \frac{5}{2}V' = -10V - \frac{5}{2}V',$$
so
$$V'' + \frac{5}{2}V' + 10V = 0.$$
The roots of this characteristic equation are $-\frac{5}{4} \pm i\omega$, so
$$V(t) = e^{-5t/4}\big(A\cos(\omega t) + B\sin(\omega t)\big).$$
The initial conditions give $V(0) = 1$, hence $A = 1$, and
$$V'(0) = -5I(0) - \frac{5}{2}V(0) = -10 - \frac{5}{2} = -\frac{25}{2}.$$
Since $V'(0) = -\frac{5}{4}A + \omega B$,
$$\omega B = -\frac{25}{2} + \frac{5}{4} = -\frac{45}{4}, \qquad B = -\frac{45}{4\omega} = -\frac{45}{4} \cdot \frac{4}{3\sqrt{15}} = -\sqrt{15}.$$
Therefore
$$V(t) = e^{-5t/4}\left(\cos(\omega t) - \sqrt{15}\sin(\omega t)\right).$$

For the current, solve the second equation for $I$:
$$I = -\frac{1}{5}\left(V' + \frac{5}{2}V\right).$$
Now $V' = e^{-5t/4}\left[-\frac{25}{2}\cos(\omega t) + \frac{\sqrt{15}}{2}\sin(\omega t)\right]$ and $\frac{5}{2}V = e^{-5t/4}\left[\frac{5}{2}\cos(\omega t) - \frac{5\sqrt{15}}{2}\sin(\omega t)\right]$, so
$$V' + \frac{5}{2}V = e^{-5t/4}\left[-10\cos(\omega t) - 2\sqrt{15}\sin(\omega t)\right],$$
and hence
$$I(t) = e^{-5t/4}\left(2\cos(\omega t) + \frac{2\sqrt{15}}{5}\sin(\omega t)\right).$$
Both expressions have the common damping factor $e^{-5t/4}$, so the current and voltage oscillate with a decaying amplitude. The initial values check: $V(0) = 1$ and $I(0) = 2$.