---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
references:
  - kind: theorem
    label: "Theorem 10.18.1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 708
    excerpt: "If $f(t)$ is continuous on $[0,2\\pi]$, then the trigonometric function $g(t) = 1/2\\,a_0 + a_1\\cos t + \\cdots + a_n\\cos nt + b_1\\sin t + \\cdots + b_n\\sin nt$ that minimizes the mean square error $\\int_0^{2\\pi}[f(t)-g(t)]^2dt$ has coefficients $a_k = \\frac{1}{\\pi}\\int_0^{2\\pi} f(t)\\cos kt\\,dt$ and $b_k = \\frac{1}{\\pi}\\int_0^{2\\pi} f(t)\\sin kt\\,dt$."
---

## Problem

If $f(t)$ is defined and continuous on the interval $[0, T]$, show that $f(T\tau/2\pi)$ is defined and continuous for $\tau$ in the interval $[0, 2\pi]$. Use this fact to show how Theorem 10.18.2 follows from Theorem 10.18.1.

## Hint

The map $\tau \mapsto T\tau/2\pi$ sends $[0,2\pi]$ continuously onto $[0,T]$, and a composition of continuous functions is continuous. Then change variables $t = T\tau/2\pi$ in the mean square error integral.

## Solution

Let $F(\tau) = f(T\tau/2\pi)$. For $\tau \in [0, 2\pi]$ the argument $T\tau/2\pi$ lies in $[0, T]$, where $f$ is defined, so $F$ is defined. The linear map $\tau \mapsto T\tau/2\pi$ is continuous, and the composition of continuous functions is continuous, so $F$ is continuous on $[0,2\pi]$.

Now let
$$G(\tau) = \frac{1}{2}a_0 + \sum_{k=1}^{n}\left( a_k\cos k\tau + b_k\sin k\tau \right),$$
which corresponds to $g(t) = \frac{1}{2}a_0 + \sum_{k=1}^n \left( a_k\cos\frac{2k\pi t}{T} + b_k\sin\frac{2k\pi t}{T} \right)$ under $t = T\tau/2\pi$. With this substitution, $dt = \frac{T}{2\pi}d\tau$, and
$$\int_0^T [f(t)-g(t)]^2\,dt = \frac{T}{2\pi}\int_0^{2\pi}[F(\tau)-G(\tau)]^2\,d\tau.$$
The constant factor $T/2\pi > 0$ does not affect the minimizer, so $g$ minimizes the left side exactly when $G$ minimizes the right side. By Theorem 10.18.1 the minimizing coefficients for $F$ are
$$a_k = \frac{1}{\pi}\int_0^{2\pi}F(\tau)\cos k\tau\,d\tau, \qquad b_k = \frac{1}{\pi}\int_0^{2\pi}F(\tau)\sin k\tau\,d\tau.$$
Changing variables back to $t$ (using $F(\tau) = f(t)$, $\cos k\tau = \cos(2k\pi t/T)$ and $d\tau = \frac{2\pi}{T}dt$) gives
$$a_k = \frac{2}{T}\int_0^T f(t)\cos\frac{2k\pi t}{T}\,dt, \qquad b_k = \frac{2}{T}\int_0^T f(t)\sin\frac{2k\pi t}{T}\,dt,$$
which is Theorem 10.18.2.
