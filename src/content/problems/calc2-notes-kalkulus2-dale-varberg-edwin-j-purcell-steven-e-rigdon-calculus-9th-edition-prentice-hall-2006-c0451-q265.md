---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q265"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "9.2 Exercise 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q265.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

39. Suppose that Mary rolls a fair die until a "6" occurs. Let $X$ denote the random variable that is the number of tosses needed for this "6" to occur. Find the probability distribution for $X$ and verify that all the probabilities sum to $1$.

## Hint

$X = k$ means $k-1$ failures followed by a success, each roll independent with $P(6) = \frac{1}{6}$.

## Solution

For $X = k$ the first $k-1$ rolls must avoid $6$, and the $k$-th roll must be $6$. The rolls are independent, so

$$P(X = k) = \left(\frac{5}{6}\right)^{k-1}\frac{1}{6}, \qquad k = 1, 2, 3, \ldots$$

Check that the probabilities sum to $1$:

$$\sum_{k=1}^{\infty}\left(\frac{5}{6}\right)^{k-1}\frac{1}{6} = \frac{1}{6}\cdot\frac{1}{1-5/6} = \frac{1}{6}\cdot 6 = 1.$$

So the distribution is geometric with parameter $\frac{1}{6}$.
