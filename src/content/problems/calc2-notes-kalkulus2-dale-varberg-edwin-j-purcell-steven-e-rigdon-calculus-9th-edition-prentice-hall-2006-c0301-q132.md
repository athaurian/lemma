---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q132"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

Let $0 \le f(x) \le g(x)$ for all $x$ in $[0, 1]$, and let $R$ and $S$ be the regions under the graphs of $f$ and $g$, respectively. Prove or disprove that $\bar{y}_R \le \bar{y}_S$.

## Hint

The claim is false. Try to make $g$ slightly larger than $f$ only where $f$ is very small, which adds area near the bottom of $S$ without raising its centroid much.

## Solution

The statement is false, and here is a counterexample.

Let $f(x) = x$ on $[0,1]$, and let

$$g(x) = \begin{cases} x + \frac{1}{10}\left(1 - 10x\right) & 0 \le x \le \frac{1}{10},\\ x & \frac{1}{10} \le x \le 1.\end{cases}$$

Then $g$ is continuous and $0 \le f(x) \le g(x)$ on $[0,1]$.

For $R$ (under $f$):

$$A_R = \int_0^1 x\,dx = \frac{1}{2}, \qquad \bar{y}_R = \frac{\frac{1}{2}\int_0^1 x^2\,dx}{A_R} = \frac{1/6}{1/2} = \frac{1}{3}.$$

For $S$ (under $g$), the extra piece over $f$ contributes

$$\int_0^{1/10} \frac{1}{10}(1 - 10x)\,dx = \frac{1}{10}\cdot\frac{1}{10}\cdot\frac{1}{2} = \frac{1}{200},$$

so $A_S = \frac{1}{2} + \frac{1}{200} = \frac{101}{200}$. Also

$$\int_0^1 g(x)^2\,dx = \int_0^1 x^2\,dx + \int_0^{1/10}\left(2x\cdot\frac{1-10x}{10} + \left(\frac{1-10x}{10}\right)^2\right)dx = \frac{1}{3} + \frac{1}{3000} + \frac{1}{3000} = \frac{167}{500}.$$

Therefore

$$\bar{y}_S = \frac{\frac{1}{2}\int_0^1 g^2\,dx}{A_S} = \frac{167/1000}{101/200} = \frac{167}{505}.$$

Since $\frac{167}{505} \approx 0.3307$ and $\frac{1}{3} \approx 0.3333$, we get $\bar{y}_S < \bar{y}_R$. The proposed inequality $\bar{y}_R \le \bar{y}_S$ fails.
