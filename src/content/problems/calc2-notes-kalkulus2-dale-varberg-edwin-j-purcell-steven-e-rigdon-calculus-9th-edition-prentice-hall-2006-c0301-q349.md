---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q349"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q349.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(x) = \int_0^x \sqrt{1 + \cos^2 t}\,dt$, then $f$ has an inverse. (Why?) Let $A = f(\pi/2)$ and $B = f(5\pi/6)$. Find

(a) $(f^{-1})'(A)$,

(b) $(f^{-1})'(B)$,

(c) $(f^{-1})'(0)$.

## Hint

Use the Fundamental Theorem of Calculus for $f'$, note that $f' > 0$, and apply $(f^{-1})'(y) = 1/f'(x)$ at $y = f(x)$.

## Solution

By the Fundamental Theorem of Calculus,
$$f'(x) = \sqrt{1 + \cos^2 x} \ge 1 > 0,$$
so $f$ is strictly increasing and therefore has an inverse. Also $f(0) = 0$, $A = f(\pi/2)$, and $B = f(5\pi/6)$.

Theorem B gives $(f^{-1})'(y) = \frac{1}{f'(x)}$ where $y = f(x)$.

(a) At $x = \pi/2$: $f'(\pi/2) = \sqrt{1 + 0} = 1$, so
$$(f^{-1})'(A) = \frac{1}{1} = 1.$$

(b) At $x = 5\pi/6$: $\cos(5\pi/6) = -\frac{\sqrt{3}}{2}$, so $f'(5\pi/6) = \sqrt{1 + \frac{3}{4}} = \frac{\sqrt{7}}{2}$, and
$$(f^{-1})'(B) = \frac{2}{\sqrt{7}} = \frac{2\sqrt{7}}{7}.$$

(c) At $x = 0$: $f'(0) = \sqrt{1 + 1} = \sqrt{2}$, so
$$(f^{-1})'(0) = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.$$

$$\boxed{(a)\ 1 \qquad (b)\ \frac{2\sqrt{7}}{7} \qquad (c)\ \frac{\sqrt{2}}{2}}$$
