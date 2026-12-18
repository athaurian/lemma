---
id: "calc1-notes-varberg-calculus-c0268-q112"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
audit_notes:
  - "The source figure is reproduced as a vector SVG extracted from the source page (region [84.5,442,183.7,506.5] pt)."
---

## Problem

Find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the area under a step function from $0$ to $x$ shaded, labeled $A(x)$, with $x$ between $0$ and $5$.

![Graph of the area under the step function from 0 to x, labeled A(x)](/diagrams/calc1-notes-varberg-calculus-c0268-q112-fig1.svg)

## Hint

On each unit interval the step function is constant, so $A$ is piecewise linear with slope equal to the step height.

## Solution

The step heights alternate between $2$ and $1$, starting with $2$ on $[0,1]$. Accumulating the area gives

$$A(x) = \begin{cases} 2x & 0 \le x \le 1\\ 2+(x-1) & 1 < x \le 2\\ 3+2(x-2) & 2 < x \le 3\\ 5+(x-3) & 3 < x \le 4\\ \dots\end{cases}$$

The graph is a continuous polygonal line with slopes $2, 1, 2, 1, \dots$

## Rubric Notes

Official answer key: $A(x) = 2x$ on $[0,1]$; $2+(x-1)$ on $(1,2]$; $3+2(x-2)$ on $(2,3]$; $5+(x-3)$ on $(3,4]$; etc.
