import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

export type DesignScreen = {
  image: string;
  label: string;
};

export type DesignScreenFlow = {
  label: string;
  screens: DesignScreen[];
};

type FlowDefinition = {
  label: string;
  folder: string;
  recursive?: boolean;
  includeRootFiles?: boolean;
};

const flowDefinitions: Record<string, FlowDefinition[]> = {
  "civic-voice": [
    {
      label: "Mobile app flow",
      folder: "CivicVoice",
      recursive: true,
      includeRootFiles: false,
    },
    {
      label: "Additional mobile screens",
      folder: "CivicVoice",
    },
  ],
  "curl-diary": [{ label: "Mobile app flow", folder: "Curldairy" }],
  mart: [
    { label: "Mobile flow", folder: "Mart-Mobile" },
    { label: "Desktop flow", folder: "Mart-desktop" },
  ],
  medislot: [{ label: "Mobile app flow", folder: "Medislot" }],
  "whatsapp-scheduler": [
    { label: "Mobile flow", folder: "Whatsapp_Mobile" },
    { label: "Desktop flow", folder: "Whatsapp_Desktop" },
  ],
};

const projectsDirectory = join(
  process.cwd(),
  "public",
  "images",
  "projects"
);
const imageExtensions = /\.(?:png|jpe?g|webp|avif)$/i;
const screenOrder = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

function collectImageFiles(
  rootDirectory: string,
  recursive: boolean,
  includeRootFiles: boolean
): string[] {
  const imageFiles: string[] = [];

  function visit(directory: string) {
    const entries = readdirSync(directory, { withFileTypes: true }).sort(
      (left, right) => screenOrder.compare(left.name, right.name)
    );

    for (const entry of entries) {
      const filePath = join(directory, entry.name);
      if (entry.isFile() && imageExtensions.test(entry.name)) {
        if (includeRootFiles || directory !== rootDirectory) {
          imageFiles.push(filePath);
        }
      } else if (recursive && entry.isDirectory()) {
        visit(filePath);
      }
    }
  }

  visit(rootDirectory);
  return imageFiles.sort((left, right) =>
    screenOrder.compare(
      relative(rootDirectory, left),
      relative(rootDirectory, right)
    )
  );
}

function formatScreenLabel(relativePath: string): string {
  const parts = relativePath.split(sep);
  const fileName = parts.pop() ?? relativePath;
  const screenName = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+\s*[·•—–-]\s*/, "")
    .replace(/^Medi Slot\s*[·•]\s*/i, "")
    .replace(/^(?:Mart_(?:mob|desk)|(?:Desktop_whasapp|Mobile_whatsapp)_)/i, "")
    .replace(/_/g, " ")
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim();
  const stage = parts
    .pop()
    ?.replace(/^\d+\s*[·•—–-]\s*/, "")
    .replace(/[_-]/g, " ")
    .trim();

  return stage ? `${stage} · ${screenName}` : screenName;
}

export function getDesignScreenFlows(projectSlug: string): DesignScreenFlow[] {
  const definitions = flowDefinitions[projectSlug];
  if (!definitions) {
    throw new Error(`No design screen folders are configured for "${projectSlug}".`);
  }

  return definitions.map((definition) => {
    const rootDirectory = join(projectsDirectory, definition.folder);
    const imageFiles = collectImageFiles(
      rootDirectory,
      definition.recursive ?? false,
      definition.includeRootFiles ?? true
    );

    if (imageFiles.length === 0) {
      throw new Error(
        `No design screens found in "${definition.folder}" for "${projectSlug}".`
      );
    }

    return {
      label: definition.label,
      screens: imageFiles.map((filePath) => {
        const relativePath = relative(rootDirectory, filePath)
          .split(sep)
          .join("/");

        return {
          image: `/images/projects/${definition.folder}/${relativePath}`,
          label: formatScreenLabel(relativePath),
        };
      }),
    };
  });
}
