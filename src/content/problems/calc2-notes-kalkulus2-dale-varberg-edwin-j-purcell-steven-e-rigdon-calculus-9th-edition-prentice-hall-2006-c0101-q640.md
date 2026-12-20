---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q640
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q640.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

Use the formula of Problem 39 to find $D_x^4(x^4\sin x)$.

## Hint

Take $u = x^4$ and $v = \sin x$ in $D_x^n(uv) = \sum_{k=0}^{n}\binom{n}{k}D_x^k(u)D_x^{n-k}(v)$.

## Solution

With $u = x^4$ and $v = \sin x$:

$$u = x^4, \quad u' = 4x^3, \quad u'' = 12x^2, \quad u''' = 24x, \quad u'''' = 24$$

$$v = \sin x, \quad v' = \cos x, \quad v'' = -\sin x, \quad v''' = -\cos x, \quad v'''' = \sin x$$

By the Leibniz formula,

$$D_x^4(uv) = u''''v + 4u'''v' + 6u''v'' + 4u'v''' + uv''''$$

$$= 24\sin x + 96x\cos x - 72x^2\sin x - 16x^3\cos x + x^4\sin x$$

$$= (x^4 - 72x^2 + 24)\sin x + (96x - 16x^3)\cos x$$
