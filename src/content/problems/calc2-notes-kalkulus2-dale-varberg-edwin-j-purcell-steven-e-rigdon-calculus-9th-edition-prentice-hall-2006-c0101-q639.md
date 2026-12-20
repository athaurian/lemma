---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q639
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 39
question_label: '39'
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
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

Leibniz obtained a general formula for $D_x^n(uv)$, where $u$ and $v$ are both functions of $x$. See if you can find it. *Hint:* Begin by considering the cases $n = 1$, $n = 2$, and $n = 3$.

## Hint

Compare the coefficients $1, 2, 1$ and $1, 3, 3, 1$ with the rows of Pascal's triangle.

## Solution

The product rule gives $D_x(uv) = u'v + uv'$. Differentiating once more:

$$D_x^2(uv) = u''v + u'v' + u'v' + uv'' = u''v + 2u'v' + uv''$$

$$D_x^3(uv) = u'''v + u''v' + 2u''v' + 2u'v'' + u'v'' + uv''' = u'''v + 3u''v' + 3u'v'' + uv'''$$

The coefficients are the rows of Pascal's triangle, so the general formula is

$$D_x^n(uv) = \sum_{k=0}^{n}\binom{n}{k} D_x^k(u)\,D_x^{n-k}(v)$$

Prove this by induction on $n$. The case $n = 1$ is the product rule. Assume the formula for $n$. Then

$$D_x^{n+1}(uv) = \sum_{k=0}^{n}\binom{n}{k}\left[D_x^{k+1}(u)D_x^{n-k}(v) + D_x^k(u)D_x^{n-k+1}(v)\right]$$

Reindex the first sum with $j = k + 1$:

$$D_x^{n+1}(uv) = \sum_{j=1}^{n+1}\binom{n}{j-1}D_x^{j}(u)D_x^{n+1-j}(v) + \sum_{k=0}^{n}\binom{n}{k}D_x^k(u)D_x^{n+1-k}(v)$$

The $j = n+1$ term of the first sum is $D_x^{n+1}(u)v$, and the $k = 0$ term of the second is $uD_x^{n+1}(v)$. Grouping the remaining terms by $j = k$:

$$D_x^{n+1}(uv) = D_x^{n+1}(u)v + \sum_{k=1}^{n}\left[\binom{n}{k-1} + \binom{n}{k}\right]D_x^k(u)D_x^{n+1-k}(v) + uD_x^{n+1}(v)$$

By Pascal's identity $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$, this is

$$D_x^{n+1}(uv) = \sum_{k=0}^{n+1}\binom{n+1}{k}D_x^k(u)D_x^{n+1-k}(v)$$

which completes the induction.
