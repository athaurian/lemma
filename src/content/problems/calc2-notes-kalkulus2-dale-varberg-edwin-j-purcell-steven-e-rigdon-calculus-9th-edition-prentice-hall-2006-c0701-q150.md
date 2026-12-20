---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q150"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 46
question_label: "13.7 Exercise 46"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the random variables $(X,Y)$ have joint probability density function $f(x,y)$. The **marginal probability density function** of $X$ is defined to be

$$f_X(x) = \int_{a(x)}^{b(x)} f(x,y)\,dy$$

where $a(x)$ and $b(x)$ are the smallest and largest possible values, respectively, that $y$ can be for the given $x$. Show that

(a) $P(a < X < b) = \int_a^b f_X(x)\,dx$

(b) $E(X) = \int_a^b x f_X(x)\,dx$

## Hint

Write each probability and expectation as a double integral over the joint density, then integrate out $y$ first.

## Solution

Here $a$ and $b$ are the smallest and largest possible values of $X$, so the point $(x,y)$ lies in the support exactly when $a \le x \le b$ and $a(x) \le y \le b(x)$.

**(a)** By definition of the joint density,

$$P(a < X < b) = \iint_{\{a < x < b\}} f(x,y)\,dA = \int_a^b\left[\int_{a(x)}^{b(x)} f(x,y)\,dy\right]dx = \int_a^b f_X(x)\,dx.$$

**(b)** Similarly, by the definition of expected value as a double integral,

$$E(X) = \iint x f(x,y)\,dA = \int_a^b x\left[\int_{a(x)}^{b(x)} f(x,y)\,dy\right]dx = \int_a^b x f_X(x)\,dx.$$

Both identities simply say that integrating the joint density over $y$ first reduces a two-variable average to a one-variable average against the marginal density.
