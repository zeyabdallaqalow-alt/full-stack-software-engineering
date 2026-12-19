interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Zeytun Abdullahi Qalow",
  location: "Hagadera, Kenya",
  goals: [
    "Become a skilled full-stack software engineer",
    "Improve my TypeScript skills",
    "Build practical software projects"
  ],
  githubUrl: "https://github.com/zeyabdallaqalow-alt"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
