---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q269
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 69
question_label: '69'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115-116 / book p. 106-107)"
has_diagram: false
---

## Problem

Let $f$ be differentiable and let $f'(x_0) = m$. Find $f'(-x_0)$ if

(a) $f$ is an odd function.
(b) $f$ is an even function.

## Hint

Differentiate the identity $f(-x) = \pm f(x)$ and solve for $f'(-x)$.

## Solution

(a) If $f$ is odd, $f(-x) = -f(x)$. Differentiating both sides, with the chain rule on the left,
$$-f'(-x) = -f'(x), \qquad \text{so } f'(-x) = f'(x).$$
Thus $f'$ is even and $f'(-x_0) = f'(x_0) = m$.

(b) If $f$ is even, $f(-x) = f(x)$. Differentiating,
$$-f'(-x) = f'(x), \qquad \text{so } f'(-x) = -f'(x).$$
Thus $f'$ is odd and $f'(-x_0) = -f'(x_0) = -m$.

For example, $f(x) = x^3$ is odd and $f'(x) = 3x^2$ is even, while $f(x) = x^2$ is even and $f'(x) = 2x$ is odd.
