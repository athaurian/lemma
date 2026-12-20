---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q150
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q150.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Evaluate:

(a) $\lim_{x\to 0}(1+x)^{1/x}$

(b) $\lim_{x\to 0}(1-x)^{1/x}$

The limit in part (a) determines \(e\). What special number does the limit in part (b) determine?

## Hint

(a) is the standard limit for $e$. For (b) substitute $u = -x$ and reuse (a).

## Solution

(a) This is the standard definition,
$$\lim_{x\to 0}(1+x)^{1/x} = e.$$

(b) With $u = -x$,
$$\lim_{x\to 0}(1-x)^{1/x} = \lim_{u\to 0}(1+u)^{-1/u} = \left[\lim_{u\to 0}(1+u)^{1/u}\right]^{-1} = e^{-1} = \frac{1}{e}.$$
The limit in part (b) determines $1/e$.
