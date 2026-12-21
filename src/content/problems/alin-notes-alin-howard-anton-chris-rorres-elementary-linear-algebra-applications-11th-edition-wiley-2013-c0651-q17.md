---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

(Fibonacci Shift-Register Random-Number Generator) A well-known method of generating a sequence of "pseudorandom" integers $x_0,x_1,x_2,x_3,\ldots$ in the interval from $0$ to $p-1$ is based on the following algorithm:

(i) Pick any two integers $x_0$ and $x_1$ from the range $0,1,2,\ldots,p-1$.
(ii) Set $x_{n+1}=(x_n+x_{n-1}) \bmod p$ for $n=1,2,\ldots$.

Here $x \bmod p$ denotes the number in the interval from $0$ to $p-1$ that differs from $x$ by a multiple of $p$. For example, $35 \bmod 9=8$ (because $8=35-3\cdot 9$), $36 \bmod 9=0$ (because $0=36-4\cdot 9$), and $-3 \bmod 9=6$ (because $6=-3+1\cdot 9$).

(a) Generate the sequence of pseudorandom numbers that results from the choices $p=15$, $x_0=3$, and $x_1=7$ until the sequence starts repeating.

(b) Show that the following formula is equivalent to step (ii) of the algorithm:
$$\begin{bmatrix} x_{n+1} \\ x_{n+2} \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_{n-1} \\ x_n \end{bmatrix} \bmod p \qquad \text{for } n=1,2,3,\ldots$$

(c) Use the formula in part (b) to generate the sequence of vectors for the choices $p=21$, $x_0=5$, and $x_1=5$ until the sequence starts repeating.

Remark: If we take $p=1$ and pick $x_0$ and $x_1$ from the interval $[0,1)$, then the above random-number generator produces pseudorandom numbers in the interval $[0,1)$. The resulting scheme is precisely Arnold's cat map. Furthermore, if we eliminate the modular arithmetic in the algorithm and take $x_0=x_1=1$, then the resulting sequence of integers is the famous Fibonacci sequence, $1,1,2,3,5,8,13,21,34,55,89,\ldots$, in which each number after the first two is the sum of the preceding two numbers.

## Hint

The sequence repeats as soon as a pair $(x_{n-1},x_n)$ repeats. For part (b), write out the two rows of the matrix product.

## Solution

(a) With $p=15$, $x_0=3$, $x_1=7$:
$$3, 7, 10, 2, 12, 14, 11, 10, 6, 1, 7, 8, 0, 8, 8, 1, 9, 10, 4, 14, 3, 2, 5, 7, 12, 4, 1, 5, 6, 11, 2, 13, 0, 13, 13, 11, 9, 5, 14, 4, 3, 7,\ldots$$
The pair $(x_{40},x_{41})=(3,7)=(x_0,x_1)$, so from there the sequence repeats.

(b) The first row of the product is $x_{n-1}+x_n$, which equals $x_{n+1}$ by step (ii). The second row is $x_{n-1}+2x_n= (x_n+x_{n-1})+x_n = x_{n+1}+x_n = x_{n+2}$, again by step (ii).

(c) With $p=21$, $x_0=x_1=5$, the vectors $\begin{bmatrix} x_{n-1} \\ x_n \end{bmatrix}$ are
$$(5,5),\ (10,15),\ (4,19),\ (2,0),\ (2,2),\ (4,6),\ (10,16),\ (5,0),\ (5,5),\ldots$$
so the sequence repeats after eight vectors.

## Rubric Notes

Official answer key:

(a) $3, 7, 10, 2, 12, 14, 11, 10, 6, 1, 7, 8, 0, 8, 8, 1, 9, 10, 4, 14, 3, 2, 5, 7, 12, 4, 1, 5, 6, 11, 2, 13, 0, 13, 13, 11, 9, 5, 14, 4, 3, 7,\ldots$

(c) $(5,5), (10,15), (4,19), (2,0), (2,2), (4,6), (10,16), (5,0), (5,5), \ldots$
