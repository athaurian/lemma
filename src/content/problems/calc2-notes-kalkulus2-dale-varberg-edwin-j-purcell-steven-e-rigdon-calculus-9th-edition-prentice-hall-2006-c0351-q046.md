---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q046
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 46
question_label: '46'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

46. Prove that $\log_2 3$ is irrational. Hint: Use proof by contradiction.

## Hint

Suppose $\log_2 3 = p/q$ with integers $p, q$, and rewrite it as $2^p = 3^q$.

## Solution

Suppose, for contradiction, that $\log_2 3$ is rational, say $\log_2 3 = \frac{p}{q}$ with integers $p, q$, $q \neq 0$, and $\gcd(p,q) = 1$.

By definition of the logarithm, $2^{p/q} = 3$. Raising both sides to the $q$-th power gives

$$2^p = 3^q.$$

Since $3 > 1$, $\log_2 3 > 0$, so $p$ and $q$ have the same sign. Replacing both by their negatives if needed keeps the equation $2^p = 3^q$, so we may take $p, q > 0$.

Now $2^p$ is even, while $3^q$ is odd, a contradiction. Equivalently, unique prime factorization gives $2^p = 3^q$ only when $p = q = 0$. Hence $\log_2 3$ is irrational.
