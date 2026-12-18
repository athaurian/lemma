---
id: "calc1-notes-varberg-calculus-c0431-q189"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 189
question_label: "Problem Set 8.4 #55"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q189.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

The gamma probability density function is

$$f(x)=\begin{cases}Cx^{a-1}e^{-bx}, & \text{if } x>0\\[2mm] 0, & \text{if } x\le0\end{cases}$$

where $a$ and $b$ are positive constants. (Both the gamma and the Weibull distributions are used to model lifetimes of people, animals, and equipment.)

(a) Find the value of $C$, depending on both $a$ and $b$, that makes $f(x)$ a probability density function.

(b) For the value of $C$ found in part (a), find the value of the mean $\mu$.

(c) For the value of $C$ found in part (a), find the variance $\sigma^2$.

## Hint

Substitute $u=bx$ and use $\int_0^\infty u^{a-1}e^{-u}du=\Gamma(a)$. For moments use $\int_0^\infty x^m f(x)dx=\frac{\Gamma(a+m)}{b^m\Gamma(a)}$.

## Solution

(a) With $u=bx$, $\int_0^{\infty}Cx^{a-1}e^{-bx}dx=\dfrac{C}{b^a}\Gamma(a)$. Setting this equal to 1 gives $C=\boxed{\dfrac{b^a}{\Gamma(a)}}$.

(b) $$\mu=\int_0^{\infty}x\,f(x)dx=\frac{b^a}{\Gamma(a)}\cdot\frac{\Gamma(a+1)}{b^{a+1}}=\frac{a\Gamma(a)}{b\,\Gamma(a)}=\boxed{\frac{a}{b}}.$$

(c) $$E(X^2)=\frac{b^a}{\Gamma(a)}\cdot\frac{\Gamma(a+2)}{b^{a+2}}=\frac{(a+1)a}{b^2},$$

so

$$\sigma^2=E(X^2)-\mu^2=\frac{a(a+1)}{b^2}-\frac{a^2}{b^2}=\boxed{\frac{a}{b^2}}.$$
