---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q266
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 66
question_label: '66'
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

Suppose that $f(x + y) = f(x)f(y)$ for all $x$ and $y$. Show that if $f'(0)$ exists then $f'(a)$ exists and $f'(a) = f(a)f'(0)$.

## Hint

Use the functional equation to write $f(a + h) - f(a) = f(a)(f(h) - f(0))$ and show $f(0) = 1$ unless $f$ is identically zero.

## Solution

By the functional equation,
$$f(a + h) - f(a) = f(a)f(h) - f(a) = f(a)(f(h) - f(0))$$
provided $f(0) = 1$. To see that, put $x = y = 0$: $f(0) = f(0)^2$, so $f(0)$ is $0$ or $1$. If $f$ is not identically zero, choose $x$ with $f(x) \neq 0$. Then $f(x) = f(x + 0) = f(x)f(0)$ forces $f(0) = 1$.

Assuming $f'(0)$ exists,
$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} = f(a)\lim_{h \to 0} \frac{f(h) - f(0)}{h} = f(a)f'(0),$$
so the limit exists and equals $f(a)f'(0)$. If $f$ is identically zero, then $f' \equiv 0$ and the identity $f'(a) = f(a)f'(0)$ is trivially true.
