---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q462
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

A function $f$ is said to be nondecreasing on an interval $I$ if $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$ for $x_1$ and $x_2$ in $I$. Similarly, $f$ is nonincreasing on $I$ if $x_1 < x_2 \Rightarrow f(x_1) \ge f(x_2)$ for $x_1$ and $x_2$ in $I$.

(a) Sketch the graph of a function that is nondecreasing but not increasing.

(b) Sketch the graph of a function that is nonincreasing but not decreasing.

## Hint

"Increasing" means strict: $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$. To be nondecreasing but not increasing you need a flat spot where the function does not strictly rise.

## Solution

(a) Nondecreasing means the graph never goes down. It fails to be increasing exactly when it is constant somewhere. Example: the step function
$$f(x) = \begin{cases} 0, & x < 0 \\ 1, & x \ge 0 \end{cases}$$
is nondecreasing (it never decreases) but not increasing ($0 < 1$ yet $f(0) = f(1) = 1$). Sketch: a horizontal segment at height 0 for $x<0$ with a jump up to a horizontal segment at height 1 for $x \ge 0$. A continuous example is $f(x) = |x|$ on $[0,\infty)$... more simply the constant function $f(x) = 0$ is nondecreasing but not increasing.

(b) Mirror image: the step function
$$f(x) = \begin{cases} 1, & x < 0 \\ 0, & x \ge 0 \end{cases}$$
is nonincreasing but not decreasing. Sketch: horizontal at height 1, jump down, horizontal at 0.

$$\boxed{\text{(a) e.g. } f(x)=0 \text{ for } x<0, f(x)=1 \text{ for } x \ge 0; \quad \text{(b) the same graph reflected vertically}}$$
