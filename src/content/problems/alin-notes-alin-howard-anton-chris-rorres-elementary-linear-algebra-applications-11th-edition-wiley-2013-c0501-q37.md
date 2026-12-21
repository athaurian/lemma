---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required)

(a) Show that if $f = f(x)$ is twice differentiable, then the function $D : C^2(-\infty, \infty) \to F(-\infty, \infty)$ defined by $D(f) = f''(x)$ is a linear transformation.

(b) Find a basis for the kernel of $D$.

(c) Show that the set of functions satisfying the equation $D(f) = f(x)$ is a two-dimensional subspace of $C^2(-\infty, \infty)$, and find a basis for this subspace.

## Hint

Use linearity of the derivative. For (b) integrate $f'' = 0$ twice, and for (c) solve the differential equation $f'' = f$.

## Solution

(a) If $f, g$ are twice differentiable and $k$ is a scalar, then
$$D(f + g) = (f + g)'' = f'' + g'' = D(f) + D(g), \qquad D(kf) = (kf)'' = kf'' = kD(f).$$
So $D$ is linear.

(b) $D(f) = 0$ means $f''(x) = 0$ on $(-\infty, \infty)$. Integrating twice gives $f(x) = c_1 + c_2 x$. Hence
$$\ker(D) = \operatorname{span}\{1, x\},$$
and $\{1, x\}$ is a basis.

(c) $D(f) = f$ is the linear differential equation $f'' - f = 0$. Its solutions are $f(x) = c_1 e^x + c_2 e^{-x}$. The set of solutions is the kernel of the linear operator $D - I$, hence a subspace of $C^2(-\infty, \infty)$, and
$$\{e^x, e^{-x}\}$$
is a basis, so the subspace is two-dimensional.
