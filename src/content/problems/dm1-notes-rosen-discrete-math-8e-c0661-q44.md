---
id: dm1-notes-rosen-discrete-math-8e-c0661-q44
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 44
question_label: Exercise 44
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q206
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q206
---

## Problem

Which of these collections of subsets are partitions of the set of integers?

a) the set of even integers and the set of odd integers

b) the set of positive integers and the set of negative integers

c) the set of integers divisible by 3, the set of integers leaving a remainder of 1 when divided by 3, and the set of integers leaving a remainder of 2 when divided by 3

d) the set of integers less than $-100$, the set of integers with absolute value not exceeding 100, and the set of integers greater than 100

e) the set of integers not divisible by 3, the set of even integers, and the set of integers that leave a remainder of 3 when divided by 6

## Hint

Check whether every integer lies in exactly one subset. An integer can be missing (look at 0 or at boundary values) or can lie in two subsets at once.

## Solution

a) Yes. Every integer is even or odd, and no integer is both.

b) No. The integer 0 is neither positive nor negative, so it belongs to no subset.

c) Yes. Every integer leaves exactly one of the remainders 0, 1, 2 on division by 3.

d) Yes. Every integer satisfies exactly one of $x < -100$, $|x| \le 100$, $x > 100$.

e) No. The integer 2 is even and is not divisible by 3, so it belongs to two subsets.
