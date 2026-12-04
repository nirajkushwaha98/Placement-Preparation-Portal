// Two quick-check questions per Learn topic. `answer` is the index of the right option.
// Keys match the topic ids in studyTopics.js.

export const STUDY_QUIZ = {
  'big-o': [
    {
      q: 'What is the time complexity of reading arr[i] from an array?',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
      answer: 2,
      why: 'The computer jumps straight to the index, so it takes the same time for any array size.',
    },
    {
      q: 'A loop inside another loop, both running over n items, is usually:',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
      answer: 3,
      why: 'The inner loop runs n times for each of the n outer steps, so n x n = n^2.',
    },
  ],
  arrays: [
    {
      q: 'What does it cost to insert a value in the middle of an array?',
      options: ['O(1)', 'O(log n)', 'O(n^2)', 'O(n)'],
      answer: 3,
      why: 'The values after that position must shift one place, which can touch up to n items.',
    },
    {
      q: 'What is the index of the first element of an array?',
      options: ['1', '0', '-1', 'n'],
      answer: 1,
      why: 'Indexes start at 0. The last index is n - 1.',
    },
  ],
  'linked-lists': [
    {
      q: 'What does one node of a singly linked list store?',
      options: ['Only a value', 'Only an index', 'A value and a pointer to the next node', 'Two values'],
      answer: 2,
      why: 'The pointer is what links the nodes into a chain.',
    },
    {
      q: 'How long does it take to add a node at the head?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
      answer: 0,
      why: 'You only change the head pointer. Nothing has to move or be searched.',
    },
  ],
  'stacks-queues': [
    {
      q: 'Which structure follows Last In, First Out (LIFO)?',
      options: ['Queue', 'Both of them', 'Stack', 'Neither of them'],
      answer: 2,
      why: 'A stack gives back the newest item first, like a pile of plates.',
    },
    {
      q: 'Which structure is the natural choice for checking balanced brackets?',
      options: ['Queue', 'Stack', 'Sorted array', 'Graph'],
      answer: 1,
      why: 'The most recent opening bracket must be closed first, which is exactly how a stack works.',
    },
  ],
  trees: [
    {
      q: 'In a binary search tree, where do smaller values go?',
      options: ['Right subtree', 'Anywhere', 'At the root', 'Left subtree'],
      answer: 3,
      why: 'Smaller values go left and larger values go right. That rule makes search fast.',
    },
    {
      q: 'Inorder traversal of a BST visits the values:',
      options: ['In sorted order', 'In reverse order', 'Level by level', 'In random order'],
      answer: 0,
      why: 'Left subtree, then node, then right subtree gives smallest to largest.',
    },
  ],
  graphs: [
    {
      q: 'Which search finds the shortest path in an unweighted graph?',
      options: ['DFS', 'BFS', 'Neither', 'Sorting'],
      answer: 1,
      why: 'BFS explores level by level, so the first time it reaches a node is by the fewest edges.',
    },
    {
      q: 'Why do we keep a visited set during a graph search?',
      options: ['To save memory', 'To sort the nodes', 'To count the edges', 'To avoid looping forever in cycles'],
      answer: 3,
      why: 'Without it, a cycle would send the search around the same nodes again and again.',
    },
  ],
  sorting: [
    {
      q: 'Which of these always takes O(n log n) time?',
      options: ['Bubble sort', 'Merge sort', 'Insertion sort', 'Quick sort'],
      answer: 1,
      why: 'Merge sort always splits in half. Quick sort can fall to O(n^2) on bad input.',
    },
    {
      q: 'After one full bubble sort pass, which value is in its final place?',
      options: ['The smallest', 'The middle one', 'The largest', 'None of them'],
      answer: 2,
      why: 'Each swap carries the largest value forward until it reaches the end.',
    },
  ],
  recursion: [
    {
      q: 'What makes a recursive function stop calling itself?',
      options: ['A for loop', 'A base case', 'A global variable', 'A class'],
      answer: 1,
      why: 'The base case is the simple answer that needs no more calls.',
    },
    {
      q: 'What can happen if recursion goes too deep?',
      options: ['The code gets faster', 'The output gets sorted', 'A stack overflow', 'Nothing'],
      answer: 2,
      why: 'Every call waits on the call stack, and the stack has a limited size.',
    },
  ],
  'dynamic-programming': [
    {
      q: 'Dynamic programming helps most when:',
      options: ['The same sub-problems repeat', 'The input is already sorted', 'There is no recursion', 'n is very small'],
      answer: 0,
      why: 'Saving each sub-problem answer means it is only worked out once.',
    },
    {
      q: 'What is memoization?',
      options: ['Deleting unused memory', 'Sorting the results', 'Saving answers of sub-problems so they can be reused', 'Adding more loops'],
      answer: 2,
      why: 'You store each answer (for example in a dictionary) and look it up next time.',
    },
  ],
};
