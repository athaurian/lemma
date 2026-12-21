---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 13
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 677 / book p. 663)"
rubric_files: []
---

## Problem

Given a positive integer $n$ greater than 1, the number of positive integers less than $n$ and relatively prime to $n$ is called the **Euler phi function** of $n$ and is denoted by $\phi(n)$. For example, $\phi(6)=2$ since only two positive integers (1 and 5) are less than 6 and have no common factor with 6.

(a) Using a computer, for each value of $n=2,3,\ldots,25$ compute and print out all positive integers that are less than $n$ and relatively prime to $n$. Then use these integers to determine the values of $\phi(n)$ for $n=2,3,\ldots,25$. Can you discover a pattern in the results?

(b) It can be shown that if $\{p_1,p_2,p_3,\ldots,p_m\}$ are all the distinct prime factors of $n$, then
$$\phi(n)=n\left(1-\frac{1}{p_1}\right)\left(1-\frac{1}{p_2}\right)\left(1-\frac{1}{p_3}\right)\cdots\left(1-\frac{1}{p_m}\right).$$
For example, since $\{2,3\}$ are the distinct prime factors of 12, we have
$$\phi(12)=12\left(1-\frac{1}{2}\right)\left(1-\frac{1}{3}\right)=4,$$
which agrees with the fact that $\{1,5,7,11\}$ are the only positive integers less than 12 and relatively prime to 12. Using a computer, print out all the prime factors of $n$ for $n=2,3,\ldots,25$. Then compute $\phi(n)$ using the formula above and compare it to your results in part (a).

## Hint

Count the units by listing them, then factor $n$ and evaluate $n\prod(1-1/p)$. For a prime $p$, $\phi(p)=p-1$.

## Solution

(a) Listing the integers less than $n$ that are relatively prime to $n$ gives

| $n$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\phi(n)$ | 1 | 2 | 2 | 4 | 2 | 6 | 4 | 6 | 4 | 10 | 4 | 12 |

### Values for n from 14 to 25

| $n$ | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\phi(n)$ | 6 | 8 | 8 | 16 | 6 | 18 | 8 | 12 | 10 | 22 | 8 | 20 |

Patterns visible in the table:

- $\phi(p)=p-1$ for every prime $p$.
- $\phi(p^{k})=p^{k}-p^{k-1}$ for prime powers, for example $\phi(9)=6$ and $\phi(25)=20$.
- $\phi$ is multiplicative: $\phi(rs)=\phi(r)\phi(s)$ when $\gcd(r,s)=1$, for example $\phi(15)=\phi(3)\phi(5)=2\cdot 4=8$.
- $\phi(n)$ is even for every $n>2$.

(b) Factoring each $n$ and evaluating $n\prod(1-1/p)$ reproduces every value in the table of part (a). For example:

- $\phi(12)=12\cdot\frac{1}{2}\cdot\frac{2}{3}=4$
- $\phi(9)=9\cdot\frac{2}{3}=6$
- $\phi(16)=16\cdot\frac{1}{2}=8$
- $\phi(25)=25\cdot\frac{4}{5}=20$
- $\phi(24)=24\cdot\frac{1}{2}\cdot\frac{2}{3}=8$

The formula reproduces every value in the table of part (a). It also explains the patterns: a prime $p$ has $\phi(p)=p-1$, a prime power has $\phi(p^{k})=p^{k-1}(p-1)$, and the product form is multiplicative over coprime factors.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q43.py` compares the two computations of $\phi(n)$ for $n=2,\ldots,25$.
