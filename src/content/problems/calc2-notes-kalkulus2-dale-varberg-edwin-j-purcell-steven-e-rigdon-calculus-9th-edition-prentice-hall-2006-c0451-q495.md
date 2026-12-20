---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q495"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "9.7 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $f(x) = \sum_{n=0}^{\infty} a_n x^n = \sum_{n=0}^{\infty} b_n x^n$ for $|x| < R$. Show that $a_n = b_n$ for all $n$. Hint: Let $x = 0$; then differentiate and let $x = 0$ again. Continue.

## Hint

Differentiate repeatedly and evaluate at $x = 0$.

## Solution

Setting $x = 0$ gives $a_0 = b_0$.

Since power series can be differentiated term by term inside their interval of convergence, $f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1} = \sum_{n=1}^{\infty} n b_n x^{n-1}$. Setting $x = 0$ gives $a_1 = b_1$.

Repeating: the $k$th derivative is $f^{(k)}(x) = \sum_{n=k}^{\infty} \frac{n!}{(n-k)!}a_n x^{n-k} = \sum_{n=k}^{\infty} \frac{n!}{(n-k)!}b_n x^{n-k}$. Setting $x = 0$ leaves only the $n = k$ term, $k!\,a_k = k!\,b_k$, hence $a_k = b_k$.

By induction, $a_n = b_n$ for all $n$. (Equivalently, a function has at most one power series representation about a point.)
