import { EventSchemas, Inngest } from "inngest";

type Events = {
  "app/generate.requested": {
    data: {
      idea: string;
      requestId: string;
    };
  };
};

export const inngest = new Inngest({
  id: "lovable-clone",
  schemas: new EventSchemas().fromRecord<Events>(),
});
