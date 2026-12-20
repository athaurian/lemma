---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q067"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 55
question_label: "8.4 Exercise 55"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q067.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

The gamma probability density function is

$$f(x) = \begin{cases} Cx^{\alpha-1}e^{-\beta x}, & \text{if } x > 0 \\ 0, & \text{if } x \le 0 \end{cases}$$

where $\alpha$ and $\beta$ are positive constants. (Both the gamma and the Weibull distributions are used to model lifetimes of people, animals, and equipment.)

(a) Find the value of $C$, depending on both $\alpha$ and $\beta$, that makes $f(x)$ a probability density function.

(b) For the value of $C$ found in part (a), find the value of the mean $\mu$.

(c) For the value of $C$ found in part (a), find the variance $\sigma^2$.

## Hint

Use $\int_0^\infty x^{k-1}e^{-\beta x}dx = \Gamma(k)/\beta^k$.

## Solution

Use the identity $\int_0^\infty x^{k-1}e^{-\beta x}dx = \Gamma(k)/\beta^k$ (substitute $u = \beta x$).

(a) We need $\int_0^\infty Cx^{\alpha-1}e^{-\beta x}dx = C\Gamma(\alpha)/\beta^\alpha = 1$, so $C = \frac{\beta^\alpha}{\Gamma(\alpha)}$.

(b) The mean is

$$\mu = \int_0^\infty x\,f(x)\,dx = C\int_0^\infty x^{\alpha}e^{-\beta x}dx = \frac{\beta^\alpha}{\Gamma(\alpha)}\cdot\frac{\Gamma(\alpha+1)}{\beta^{\alpha+1}} = \frac{\alpha}{\beta},$$

using $\Gamma(\alpha+1) = \alpha\Gamma(\alpha)$.

(c) First $E[x^2] = C\int_0^\infty x^{\alpha+1}e^{-\beta x}dx = \frac{\beta^\alpha}{\Gamma(\alpha)}\cdot\frac{\Gamma(\alpha+2)}{\beta^{\alpha+2}} = \frac{\alpha(\alpha+1)}{\beta^2}$. Hence

$$\sigma^2 = E[x^2] - \mu^2 = \frac{\alpha(\alpha+1)}{\beta^2} - \frac{\alpha^2}{\beta^2} = \frac{\alpha}{\beta^2}.$$