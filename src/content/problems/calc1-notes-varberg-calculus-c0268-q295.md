---
id: "calc1-notes-varberg-calculus-c0268-q295"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q295.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Use symmetry to help you evaluate the given integral.

$$\int_{-\pi/4}^{\pi/4}\left(|x|\sin^5 x+|x|^2\tan x\right)dx$$

## Hint

Check parity of each term: $|x|$ is even, $|x|^2$ is even, $\sin^5 x$ and $\tan x$ are odd.

## Solution

$|x|\sin^5 x$ is even times odd, hence odd, and $2$ is even times odd, hence odd. Both integrate to zero on the symmetric interval, so the integral is

$$\boxed{0}.$$
