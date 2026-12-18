---
id: "dm1-notes-mcs-mit-c0613-q37"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 37
question_label: "14.37"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 659)"
has_diagram: false
---

## Problem

Let $f, g$ be real-valued functions such that $f = \Theta(g)$ and $\lim_{x\to\infty} f(x) = \infty$. Prove that

$$\ln f \sim \ln g.$$

## Hint

$f=\Theta(g)$ means the ratio $g/f$ stays between two positive constants, so $\ln g - \ln f$ stays bounded. Meanwhile $\ln f \to \infty$.

## Solution

Since $f = \Theta(g)$, there are constants $c_1, c_2 > 0$ and an $x_0$ such that for $x \ge x_0$,

$$c_1 f(x) \le g(x) \le c_2 f(x).$$

(For large $x$, $f$ is positive because $f \to \infty$, and so is $g$.) Taking logarithms,

$$\ln c_1 + \ln f \le \ln g \le \ln c_2 + \ln f,$$

so $|\ln g - \ln f| \le \max(|\ln c_1|, |\ln c_2|)$, which is a constant.

Since $f \to \infty$, $\ln f \to \infty$. Dividing the identity $\ln g = \ln f + (\ln g - \ln f)$ by $\ln f$,

$$\frac{\ln g}{\ln f} = 1 + \frac{\ln g - \ln f}{\ln f} \to 1 + 0 = 1,$$

that is, $\ln f \sim \ln g$.
