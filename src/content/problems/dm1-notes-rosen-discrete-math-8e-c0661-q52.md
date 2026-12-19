---
id: dm1-notes-rosen-discrete-math-8e-c0661-q52
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 52
question_label: Exercise 52
points: null
language: en
topics:
- sets
- functions-and-sequences
proposed_topics:
- partitions
- equivalence-relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 672 / book p. 649)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: problem
  id: dm1-notes-rosen-discrete-math-8e-c0661-q33
- kind: example
  label: Example 5
  source: Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
  page: 663
  excerpt: EXAMPLE 5 Let n be a positive integer and S a set of strings. Suppose that Rn is the relation on S such that sRn t if and only if s = t, or both s and t have at least n characters and the ﬁrst n characters of s and t are the same. That is, a string of fewer than n characters is related only to itself; a string s with at least n characters is related to a string t if and only if t has at least n characters and t begins with the n characters at the start of s. For example, let n = 3 and let S be the set of all bit strings. Then sR3 t either when s = t or both s and t are bit strings of length 3 or more that begin with the same three bits.
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q214
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q214
---

## Problem

In Exercises 52 and 53, $R_n$ refers to the family of equivalence relations defined in Example 5. Recall that $s\,R_n\,t$, where $s$ and $t$ are two strings if $s = t$ or $s$ and $t$ are strings with at least $n$ characters that agree in their first $n$ characters.

Show that the partition of the set of all bit strings formed by equivalence classes of bit strings with respect to the equivalence relation $R_4$ is a refinement of the partition formed by equivalence classes of bit strings with respect to the equivalence relation $R_3$.

## Hint

Take $t$ in the $R_4$ class of $s$ and show $t$ is in the $R_3$ class of $s$. Separate the case where one of the strings has fewer than four characters.

## Solution

Let $s$ be a bit string. Take $t \in [s]_{R_4}$, so either $t = s$, or both strings have length at least 4 and agree in their first four bits.

- If $t = s$, then $t \in [s]_{R_3}$ because $R_3$ is reflexive.
- Otherwise both strings have length at least 4, hence at least 3, and agreeing in the first four bits implies agreeing in the first three. So $t\,R_3\,s$.

In both cases $t \in [s]_{R_3}$, which shows $[s]_{R_4} \subseteq [s]_{R_3}$. Therefore every block of the $R_4$ partition lies inside a block of the $R_3$ partition, so the $R_4$ partition is a refinement of the $R_3$ partition.
