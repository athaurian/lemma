---
id: "dm1-notes-mcs-mit-c0713-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 31
question_label: "Problem 15.31"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q07.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 716-717 / book pp. 708-709)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 15.7
    source: md_01/refs/mcs_mit.pdf
  - kind: problem
    label: Problem 15.8
    id: dm1-notes-mcs-mit-c0663-q08

---

## Problem

Problem 15.31.

The degree sequence of a simple graph is the weakly decreasing sequence of degrees of its vertices. For example, the degree sequence for the 5-vertex numbered tree pictured in the Figure 15.7 in Problem 15.8 is $(2,2,2,1,1)$ and for the 7-vertex tree it is $(3,3,2,1,1,1,1)$.

We're interested in counting how many numbered trees there are with a given degree sequence. We'll do this using the bijection defined in Problem 15.8 between $n$-vertex numbered trees and length $n-2$ code words whose characters are integers between 1 and $n$.

The occurrence number for a character in a word is the number of times that the character occurs in the word. For example, in the word 65622, the occurrence number for 6 is two, and the occurrence number for 5 is one. The occurrence sequence of a word is the weakly decreasing sequence of occurrence numbers of characters in the word. The occurrence sequence for this word is $(2,2,1)$ because it has two occurrences of each of the characters 6 and 2, and one occurrence of 5.

(a) There is a simple relationship between the degree sequence of an $n$-vertex numbered tree and the occurrence sequence of its code. Describe this relationship and explain why it holds. Conclude that counting $n$-vertex numbered trees with a given degree sequence is the same as counting the number of length $n-2$ code words with a given occurrence sequence.

Hint: How many times does a vertex of degree $d$ occur in the code?

For simplicity, let's focus on counting 9-vertex numbered trees with a given degree sequence. By part (a), this is the same as counting the number of length 7 code words with a given occurrence sequence.

Any length 7 code word has a pattern, which is another length 7 word over the alphabet $a,b,c,d,e,f,g$ that has the same occurrence sequence.

(b) How many length 7 patterns are there with three occurrences of $a$, two occurrences of $b$, and one occurrence of $c$ and $d$?

(c) How many ways are there to assign occurrence numbers to integers $1,2,\ldots,9$ so that a code word with those occurrence numbers would have the occurrence sequence $3,2,1,1,0,0,0,0,0$?

In general, to find the pattern of a code word, list its characters in decreasing order by number of occurrences, and list characters with the same number of occurrences in decreasing order. Then replace successive characters in the list by successive letters $a,b,c,d,e,f,g$. The code word 2468751, for example, has the pattern fecabdg, which is obtained by replacing its characters 8,7,6,5,4,2,1 by $a,b,c,d,e,f,g$, respectively. The code word 2449249 has pattern caabcab, which is obtained by replacing its characters 4,9,2 by $a,b,c$, respectively.

(d) What length 7 code word has three occurrences of 7, two occurrences of 8, one occurrence each of 2 and 9, and pattern abacbad?

(e) Explain why the number of 9-vertex numbered trees with degree sequence $(4,3,2,2,1,1,1,1,1)$ is the product of the answers to parts (b) and (c).

## Hint

In the code of a tree each vertex appears one fewer time than its degree. Then split the count of code words into a pattern (which occurrence numbers appear) and an assignment (which integers get which occurrence number).

## Solution

(a) If a vertex $v$ has degree $d$ in an $n$-vertex numbered tree, then $v$ occurs exactly $d-1$ times in its length $n-2$ code. One way to see this is the tree-building process. Every vertex starts as a tree of degree 1 (one edge to come), and each time $v$ is written into the code it is attached to a new neighbor, raising its degree by one. So the occurrence numbers of the code are the degrees of the tree with each positive value decreased by 1, and the occurrence sequence of the code is obtained from the degree sequence by subtracting 1 from every entry and deleting the zeros. This is a bijection-level statement, because the code determines the tree and vice versa, so trees with a given degree sequence are in bijection with code words with the corresponding occurrence sequence.

(b) The number of length 7 words over $\{a,b,c,d\}$ with three $a$'s, two $b$'s, one $c$ and one $d$ is

$$\frac{7!}{3!\,2!\,1!\,1!} = \boxed{420}.$$

(c) We must choose which integers get occurrence number 3, which gets 2, and which two get 1. There are $9$ choices for the integer with occurrence number 3, then $8$ for the one with occurrence number 2, then $\binom{7}{2}=21$ for the pair with occurrence number 1. Hence

$$9\cdot 8\cdot 21 = \boxed{1512},$$

which is also $9!/(1!\,1!\,2!\,5!)$.

(d) The pattern abacbad assigns $a$ to the character with most occurrences, $b$ to the next, then $c$ and $d$ to the two characters with one occurrence each, in decreasing order of the characters. So $a=7$, $b=8$, $c=9$, $d=2$, and the word is

$$7\,8\,7\,9\,8\,7\,2 = \boxed{7879872}.$$

(e) Every length 7 code word decomposes uniquely into a pattern with occurrence sequence $(3,2,1,1)$ and an assignment of distinct integers from $\{1,\ldots,9\}$ to the pattern letters, with occurrence numbers as in (c). By (b) there are 420 patterns and by (c) 1512 assignments, so the number of code words, hence of 9-vertex numbered trees with degree sequence $(4,3,2,2,1,1,1,1,1)$, is $420\cdot 1512 = \boxed{635{,}040}$.
