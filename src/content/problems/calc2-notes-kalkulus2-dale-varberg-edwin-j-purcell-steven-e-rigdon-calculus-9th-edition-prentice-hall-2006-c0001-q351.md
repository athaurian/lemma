---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q351"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the graph of $G(t) = t - [t]$.

## Hint

$[t]$ is the greatest integer less than or equal to $t$. On an interval $n \le t < n + 1$ it equals the constant $n$.

## Solution

For $n \le t < n + 1$ (with $n$ an integer), $[t] = n$, so
$$G(t) = t - n.$$
On each such interval the graph is the line segment of slope 1 rising from height 0 at $t = n$ (included, value 0) to height 1 at $t = n + 1$ (excluded, open circle). The pattern repeats with period 1, forming a sawtooth. For example, on $[0,1)$, $G(t) = t$. On $[-1,0)$, $G(t) = t + 1$.

Domain: all real numbers. Range: $[0,1)$.
