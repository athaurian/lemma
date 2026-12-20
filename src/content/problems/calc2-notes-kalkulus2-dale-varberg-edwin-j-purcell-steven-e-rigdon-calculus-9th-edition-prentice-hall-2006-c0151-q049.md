---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q049
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

Suppose $f$ is differentiable. If we use the approximation $f(x + h) \approx f(x) + f'(x)h$ the error is $\varepsilon(h) = f(x + h) - f(x) - f'(x)h$. Show that

- (a) $\lim_{h\to 0}\varepsilon(h) = 0$
- (b) $\lim_{h\to 0}\frac{\varepsilon(h)}{h} = 0$

## Hint

Differentiability makes $f$ continuous at $x$, and $\frac{\varepsilon(h)}{h} = \frac{f(x+h) - f(x)}{h} - f'(x)$.

## Solution

(a) Since $f$ is differentiable at $x$, it is continuous at $x$, so $\lim_{h\to 0}f(x + h) = f(x)$. Also $\lim_{h\to 0}f'(x)h = 0$. Therefore

$$\lim_{h\to 0}\varepsilon(h) = \lim_{h\to 0}f(x + h) - f(x) - \lim_{h\to 0}f'(x)h = f(x) - f(x) - 0 = 0.$$

(b) For $h \ne 0$,

$$\frac{\varepsilon(h)}{h} = \frac{f(x + h) - f(x)}{h} - f'(x).$$

By the definition of the derivative, $\lim_{h\to 0}\frac{f(x + h) - f(x)}{h} = f'(x)$, hence

$$\lim_{h\to 0}\frac{\varepsilon(h)}{h} = f'(x) - f'(x) = 0.$$
