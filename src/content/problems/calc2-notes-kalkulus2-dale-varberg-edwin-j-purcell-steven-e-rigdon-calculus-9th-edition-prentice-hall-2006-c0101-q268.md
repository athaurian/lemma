---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q268
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 68
question_label: '68'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

The symmetric derivative $f_s(x)$ is defined by
$$f_s(x) = \lim_{h \to 0} \frac{f(x + h) - f(x - h)}{2h}$$
Show that if $f'(x)$ exists then $f_s(x)$ exists, but that the converse is false.

## Hint

Add and subtract $f(x)$ in the numerator, and test the converse with $f(x) = |x|$ at $x = 0$.

## Solution

Suppose $f'(x)$ exists. Adding and subtracting $f(x)$ in the numerator,
$$\frac{f(x + h) - f(x - h)}{2h} = \frac{1}{2}\left(\frac{f(x + h) - f(x)}{h} + \frac{f(x) - f(x - h)}{h}\right).$$
The second fraction equals $\dfrac{f(x - h) - f(x)}{-h}$, whose limit as $h \to 0$ is $f'(x)$. Therefore
$$f_s(x) = \lim_{h \to 0} \frac{f(x + h) - f(x - h)}{2h} = \frac{1}{2}\left(f'(x) + f'(x)\right) = f'(x),$$
so $f_s(x)$ exists and equals $f'(x)$.

The converse is false. Take $f(x) = |x|$ and $x = 0$. Then $f(h) = f(-h) = |h|$, so
$$f_s(0) = \lim_{h \to 0} \frac{|h| - |-h|}{2h} = \lim_{h \to 0} 0 = 0,$$
yet $f'(0)$ does not exist, since the left slope is $-1$ and the right slope is $1$.
