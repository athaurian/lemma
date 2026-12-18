---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q059"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 59
question_label: "6.1 Exercise 59"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q059.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

The name of a variable in the JAVA programming language is a string of between 1 and 65,535 characters, inclusive, where each character can be an uppercase or a lowercase letter, a dollar sign, an underscore, or a digit, except that the first character must not be a digit. Determine the number of different variable names in JAVA.

## Hint

The first character has $54$ choices and each later character has $64$. Sum a geometric series.

## Solution

The first character is one of $52$ letters, a dollar sign, or an underscore: $54$ choices. Each of the remaining $0$ to $65{,}534$ characters is one of those $54$ or a digit: $64$ choices. Hence the number is
$$54 \sum_{j=0}^{65534} 64^j = \boxed{54 \cdot \frac{64^{65535} - 1}{63}}.$$
