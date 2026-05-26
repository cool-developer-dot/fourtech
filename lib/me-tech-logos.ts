/** Simple Icons CDN slugs — https://cdn.simpleicons.org/{slug}/00D4FF */
export type TechLogoEntry = {
  name: string;
  slug?: string;
};

export const meTechGroups: { label: string; items: TechLogoEntry[] }[] = [
  {
    label: "iOS",
    items: [
      { name: "Swift", slug: "swift" },
      { name: "SwiftUI", slug: "swift" },
      { name: "UIKit", slug: "apple" },
      { name: "Combine", slug: "swift" },
      { name: "Core Data", slug: "apple" },
      { name: "WidgetKit", slug: "apple" },
    ],
  },
  {
    label: "Android",
    items: [
      { name: "Kotlin", slug: "kotlin" },
      { name: "Jetpack Compose", slug: "jetpackcompose" },
      { name: "Coroutines", slug: "kotlin" },
      { name: "Room", slug: "android" },
      { name: "WorkManager", slug: "android" },
      { name: "Hilt", slug: "android" },
    ],
  },
  {
    label: "Cross-Platform",
    items: [
      { name: "React Native", slug: "react" },
      { name: "Expo", slug: "expo" },
      { name: "Flutter", slug: "flutter" },
      { name: "Dart", slug: "dart" },
      { name: "Native modules", slug: "react" },
      { name: "Reanimated", slug: "react" },
    ],
  },
  {
    label: "Backend Integration",
    items: [
      { name: "REST", slug: "openapiinitiative" },
      { name: "GraphQL", slug: "graphql" },
      { name: "gRPC", slug: "grpc" },
      { name: "Firebase", slug: "firebase" },
      { name: "Auth0", slug: "auth0" },
      { name: "WebSockets" },
    ],
  },
  {
    label: "Tooling",
    items: [
      { name: "Fastlane", slug: "fastlane" },
      { name: "Bitrise", slug: "bitrise" },
      { name: "Xcode Cloud", slug: "xcode" },
      { name: "Gradle", slug: "gradle" },
      { name: "Detox", slug: "testinglibrary" },
      { name: "Maestro" },
    ],
  },
];

export { techLogoUrl } from "@/lib/we-tech-logos";
