---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q353"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed text names the displayed inequality Minkowski's Inequality, but it is the weighted AM-GM (Young) inequality."
---

## Problem

Let $p > 1$, $q > 1$, and $1/p + 1/q = 1$. Show that the inverse of $f(x) = x^{p-1}$ is $f^{-1}(y) = y^{q-1}$ and use this together with Problem 46 to prove **Minkowski's Inequality**:

$$ab \le \frac{a^p}{p} + \frac{b^q}{q}, \quad a > 0, b > 0$$

## Hint

Use $(p-1)(q-1) = 1$, then apply Young's inequality from the previous problem to $f(x) = x^{p-1}$.

## Solution

From $\frac{1}{p} + \frac{1}{q} = 1$ we get $\frac{1}{q} = \frac{p-1}{p}$, hence $q = \frac{p}{p-1}$ and
$$(p-1)(q-1) = 1, \qquad q - 1 = \frac{1}{p-1}.$$
The function $f(x) = x^{p-1}$ is strictly increasing on $[0, \infty)$ with $f(0) = 0$. Solving $y = x^{p-1}$ gives
$$x = y^{\frac{1}{p-1}} = y^{q-1},$$
so $f^{-1}(y) = y^{q-1}$.

Now apply Young's inequality from Problem 46:
$$\int_0^a x^{p-1}\,dx = \frac{a^p}{p}, \qquad \int_0^b y^{q-1}\,dy = \frac{b^q}{q}.$$
Hence
$$ab \le \frac{a^p}{p} + \frac{b^q}{q}.$$
This is the weighted AM-GM inequality (Young's inequality). Equality holds when $b = f(a) = a^{p-1}$, equivalently $b^q = a^p$.

$$\boxed{ab \le \frac{a^p}{p} + \frac{b^q}{q}}$$
