---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q057"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 57
question_label: "6.1 Exercise 57"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q057.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that a password for a computer system must have at least 8, but no more than 12, characters, where each character in the password is a lowercase English letter, an uppercase English letter, a digit, or one of the six special characters $*$, $>$, $<$, $!$, $+$, and $=$.

a) How many different passwords are available for this computer system?

b) How many of these passwords contain at least one occurrence of at least one of the six special characters?

c) Using your answer to part (a), determine how long it takes a hacker to try every possible password, assuming that it takes one nanosecond for a hacker to check each possible password?

## Hint

There are $26 + 26 + 10 + 6 = 68$ allowed characters. For (b) subtract the passwords over the 62 non-special characters. For (c) multiply the count by one nanosecond and convert to years.

## Solution

There are $68$ allowed characters.

a) $\sum_{k=8}^{12} 68^k = \boxed{9{,}920{,}671{,}339{,}261{,}325{,}541{,}376}$.

b) A password with no special character uses one of $62$ characters per position, so the answer is $\sum_{k=8}^{12} (68^k - 62^k) = \boxed{6{,}641{,}514{,}961{,}387{,}068{,}437{,}760}$.

c) At one nanosecond per password the total time is about $9.92 \times 10^{12}$ seconds, which is roughly $\boxed{3.1 \times 10^{5}}$ years.
