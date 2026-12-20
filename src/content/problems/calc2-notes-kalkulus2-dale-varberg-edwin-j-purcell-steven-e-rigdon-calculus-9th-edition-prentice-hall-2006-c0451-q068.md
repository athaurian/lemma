---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q068"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 56
question_label: "8.4 Exercise 56"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

The Laplace transform, named after the French mathematician Pierre-Simon de Laplace (1749-1827), of a function $f(x)$ is given by $L\{f(t)\}(s) = \int_0^\infty f(t)e^{-st}\,dt$. Laplace transforms are useful for solving differential equations.

(a) Show that the Laplace transform of $t^\alpha$ is given by $\Gamma(\alpha+1)/s^{\alpha+1}$ and is defined for $s > 0$.

(b) Show that the Laplace transform of $e^{\alpha t}$ is given by $1/(s-\alpha)$ and is defined for $s > \alpha$.

(c) Show that the Laplace transform of $\sin(at)$ is given by $a/(s^2+a^2)$ and is defined for $s > 0$.

## Hint

Substitute $u = st$ for (a), integrate an exponential for (b), and integrate by parts twice for (c).

## Solution

(a) With $u = st$, $dt = du/s$, for $s > 0$:

$$L\{t^\alpha\}(s) = \int_0^\infty t^\alpha e^{-st}dt = \frac{1}{s^{\alpha+1}}\int_0^\infty u^\alpha e^{-u}du = \frac{\Gamma(\alpha+1)}{s^{\alpha+1}}.$$

(b) $L\{e^{\alpha t}\}(s) = \int_0^\infty e^{(\alpha-s)t}dt = \left[\frac{e^{(\alpha-s)t}}{\alpha-s}\right]_0^\infty = \frac{1}{s-\alpha}$ for $s > \alpha$, since $e^{(\alpha-s)t} \to 0$.

(c) Write $I = \int_0^\infty e^{-st}\sin(at)\,dt$. Integrating by parts twice,

$$I = \left[-\frac{e^{-st}\sin(at)}{s}\right]_0^\infty + \frac{a}{s}\int_0^\infty e^{-st}\cos(at)\,dt = \frac{a}{s}\int_0^\infty e^{-st}\cos(at)\,dt,$$

$$\int_0^\infty e^{-st}\cos(at)\,dt = \left[\frac{e^{-st}(-s\cos(at) + a\sin(at))}{s^2+a^2}\right]_0^\infty = \frac{s}{s^2+a^2}.$$

Hence $I = \frac{a}{s}\cdot\frac{s}{s^2+a^2} = \frac{a}{s^2+a^2}$ for $s > 0$.