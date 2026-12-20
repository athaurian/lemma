---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q006
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-review
question_number: 6
question_label: '6'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 101 / book p. 92)"
references:
- kind: problem
  label: "Problem 5"
  id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q005
has_diagram: false
---

## Problem

Based on your results from Problem 5, make a conjecture about the first two terms in the expansion of $(a + b)^n$ for an arbitrary $n$.

## Hint

Look at how the exponent of $a$ and the coefficient of the second term change with $n$ in each of the three expansions.

## Solution

Problem 5 gives:

$$(a + b)^3 = a^3 + 3a^2b + \cdots, \quad (a + b)^4 = a^4 + 4a^3b + \cdots, \quad (a + b)^5 = a^5 + 5a^4b + \cdots$$

In each case the first term is $a^n$ and the second is $n a^{n-1}b$. Hence we conjecture

$$(a + b)^n = a^n + n a^{n-1} b + \cdots$$

This is the leading part of the binomial theorem $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$, since $\binom{n}{0} = 1$ and $\binom{n}{1} = n$.
