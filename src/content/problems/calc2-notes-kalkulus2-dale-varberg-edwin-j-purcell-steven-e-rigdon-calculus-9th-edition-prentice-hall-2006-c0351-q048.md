---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q048
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 48
question_label: '48'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

48. (An Amusement) Given the problem of finding $y'$ if $y = x^x$, student A did the following:

**Wrong 1**

$$y = x^x, \qquad y' = x\cdot x^{x-1}\cdot 1 \quad \left(\text{misapplying the Power Rule}\right)$$

$$= x^x$$

Student B did this:

**Wrong 2**

$$y = x^x, \qquad y' = x^x\cdot \ln x\cdot 1 \quad \left(\text{misapplying the Exponential Function Rule}\right)$$

$$= x^x\ln x$$

The sum $x^x + x^x\ln x$ is correct (Example 5), so

$$\text{WRONG 1} + \text{WRONG 2} = \text{RIGHT}$$

Show that the same procedure yields a correct answer for finding the derivative of $y = f(x)^{g(x)}$.

## Hint

Write $f(x)^{g(x)} = e^{g(x)\ln f(x)}$ and differentiate with the product rule and the chain rule.

## Solution

Write $y = f(x)^{g(x)}$ with $f(x) > 0$, so that

$$y = e^{g(x)\ln f(x)}.$$

By the chain rule and the product rule,

$$y' = e^{g\ln f}\left(g'\ln f + g\frac{f'}{f}\right) = f^g \cdot g'\ln f + f^g\cdot\frac{g f'}{f}.$$

Rearranging the second term, $f^g\cdot\dfrac{g f'}{f} = g f^{g-1}f'$. So

$$y' = \underbrace{g f^{g-1}f'}_{\text{Power Rule term}} + \underbrace{f^g\ln f\cdot g'}_{\text{Exponential Rule term}}.$$

The first term is exactly what the Power Rule would give (treating the exponent $g$ as constant), and the second is exactly what the Exponential Function Rule would give (treating the base $f$ as constant). Adding the two "wrong" answers produces the correct derivative, which is why $\text{WRONG 1} + \text{WRONG 2} = \text{RIGHT}$.

For $y = x^x$, $f(x) = g(x) = x$, so $y' = x\cdot x^{x-1}\cdot 1 + x^x\ln x \cdot 1 = x^x + x^x\ln x$.
