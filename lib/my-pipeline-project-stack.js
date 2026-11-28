"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyPipelineProjectStacknew = void 0;
const aws_cdk_lib_1 = require("aws-cdk-lib");
const pipelines_1 = require("aws-cdk-lib/pipelines");
const cdk = require("aws-cdk-lib");
const aws_codepipeline_actions_1 = require("aws-cdk-lib/aws-codepipeline-actions");
const logs = require("aws-cdk-lib/aws-logs");
const lambda_stage_1 = require("./lambda-stage");
const aspect_1 = require("../aspect");
const aws_dynamodb_1 = require("aws-cdk-lib/aws-dynamodb");
//kkkk
class MyPipelineProjectStacknew extends aws_cdk_lib_1.Stack {
    constructor(scope, id, props) {
        super(scope, id, props);
        // Define the synth step
        const buildAction = new pipelines_1.CodeBuildStep("SynthStep", {
            input: pipelines_1.CodePipelineSource.gitHub("Sreerang15/my-pipeline-project", "master", {
                authentication: cdk.SecretValue.plainText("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"),
                trigger: aws_codepipeline_actions_1.GitHubTrigger.NONE,
            }),
            installCommands: ["node -v", "npm install"],
            commands: [
                "npm run build",
                "npx cdk synth",
                "node -v",
                "npx playwright install",
            ],
            logging: {
                cloudWatch: {
                    logGroup: new logs.LogGroup(this, "BuildLogGroup", {
                        logGroupName: "",
                    }),
                },
            },
        });
        // Define the pipeline
        const pipeline = new pipelines_1.CodePipeline(this, "Pipeline", {
            pipelineName: "MyNewPipeline8",
            synth: buildAction,
        });
        // Add application stage
        const lambdaStage = new lambda_stage_1.LambdaStage(this, "LambdaDeployStage");
        pipeline.addStage(lambdaStage);
        let tableProps = {
            partitionKey: { name: "id", type: aws_dynamodb_1.AttributeType.STRING },
            tableName: "MyDynamoDBTable",
        };
        tableProps.pointInTimeRecoverySpecification =
            tableProps.pointInTimeRecoverySpecification ?? {
                pointInTimeRecoveryEnabled: true,
            };
        const table = new aws_dynamodb_1.Table(this, "MyTable", tableProps);
        // Apply log retention aspect
        aws_cdk_lib_1.Aspects.of(this).add(new aspect_1.CodeBuildLogRetentionAspect(logs.RetentionDays.FIVE_YEARS));
    }
}
exports.MyPipelineProjectStacknew = MyPipelineProjectStacknew;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibXktcGlwZWxpbmUtcHJvamVjdC1zdGFjay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIm15LXBpcGVsaW5lLXByb2plY3Qtc3RhY2sudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsNkNBQWtFO0FBRWxFLHFEQUkrQjtBQUMvQixtQ0FBbUM7QUFDbkMsbUZBQXFFO0FBQ3JFLDZDQUE2QztBQUM3QyxpREFBNkM7QUFFN0Msc0NBQXdEO0FBQ3hELDJEQUtrQztBQUVsQyxNQUFNO0FBQ04sTUFBYSx5QkFBMEIsU0FBUSxtQkFBSztJQUNsRCxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQWtCO1FBQzFELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLHdCQUF3QjtRQUV4QixNQUFNLFdBQVcsR0FBRyxJQUFJLHlCQUFhLENBQUMsV0FBVyxFQUFFO1lBQ2pELEtBQUssRUFBRSw4QkFBa0IsQ0FBQyxNQUFNLENBQzlCLGdDQUFnQyxFQUNoQyxRQUFRLEVBQ1I7Z0JBQ0UsY0FBYyxFQUFFLEdBQUcsQ0FBQyxXQUFXLENBQUMsU0FBUyxDQUN2QywwQ0FBMEMsQ0FDM0M7Z0JBQ0QsT0FBTyxFQUFFLHdDQUFhLENBQUMsSUFBSTthQUM1QixDQUNGO1lBQ0QsZUFBZSxFQUFFLENBQUMsU0FBUyxFQUFFLGFBQWEsQ0FBQztZQUMzQyxRQUFRLEVBQUU7Z0JBQ1IsZUFBZTtnQkFDZixlQUFlO2dCQUNmLFNBQVM7Z0JBQ1Qsd0JBQXdCO2FBQ3pCO1lBQ0QsT0FBTyxFQUFFO2dCQUNQLFVBQVUsRUFBRTtvQkFDVixRQUFRLEVBQUUsSUFBSSxJQUFJLENBQUMsUUFBUSxDQUFDLElBQUksRUFBRSxlQUFlLEVBQUU7d0JBQ2pELFlBQVksRUFBRSxFQUFFO3FCQUNqQixDQUFDO2lCQUNIO2FBQ0Y7U0FDRixDQUFDLENBQUM7UUFFSCxzQkFBc0I7UUFDdEIsTUFBTSxRQUFRLEdBQUcsSUFBSSx3QkFBWSxDQUFDLElBQUksRUFBRSxVQUFVLEVBQUU7WUFDbEQsWUFBWSxFQUFFLGdCQUFnQjtZQUM5QixLQUFLLEVBQUUsV0FBVztTQUNuQixDQUFDLENBQUM7UUFFSCx3QkFBd0I7UUFDeEIsTUFBTSxXQUFXLEdBQUcsSUFBSSwwQkFBVyxDQUFDLElBQUksRUFBRSxtQkFBbUIsQ0FBQyxDQUFDO1FBQy9ELFFBQVEsQ0FBQyxRQUFRLENBQUMsV0FBVyxDQUFDLENBQUM7UUFFL0IsSUFBSSxVQUFVLEdBQWU7WUFDM0IsWUFBWSxFQUFFLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsNEJBQWEsQ0FBQyxNQUFNLEVBQUU7WUFDeEQsU0FBUyxFQUFFLGlCQUFpQjtTQUM3QixDQUFDO1FBRUQsVUFBVSxDQUFDLGdDQUFxRTtZQUMvRSxVQUFVLENBQUMsZ0NBQWdDLElBQUk7Z0JBQzdDLDBCQUEwQixFQUFFLElBQUk7YUFDakMsQ0FBQztRQUVKLE1BQU0sS0FBSyxHQUFHLElBQUksb0JBQUssQ0FBQyxJQUFJLEVBQUUsU0FBUyxFQUFFLFVBQVUsQ0FBQyxDQUFDO1FBRXJELDZCQUE2QjtRQUM3QixxQkFBTyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsQ0FBQyxHQUFHLENBQ2xCLElBQUksb0NBQTJCLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxVQUFVLENBQUMsQ0FDL0QsQ0FBQztJQUNKLENBQUM7Q0FDRjtBQTVERCw4REE0REMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTdGFjaywgU3RhY2tQcm9wcywgQXNwZWN0cywgSUFzcGVjdCB9IGZyb20gXCJhd3MtY2RrLWxpYlwiO1xyXG5pbXBvcnQgeyBDb25zdHJ1Y3QsIElDb25zdHJ1Y3QgfSBmcm9tIFwiY29uc3RydWN0c1wiO1xyXG5pbXBvcnQge1xyXG4gIENvZGVQaXBlbGluZSxcclxuICBDb2RlUGlwZWxpbmVTb3VyY2UsXHJcbiAgQ29kZUJ1aWxkU3RlcCxcclxufSBmcm9tIFwiYXdzLWNkay1saWIvcGlwZWxpbmVzXCI7XHJcbmltcG9ydCAqIGFzIGNkayBmcm9tIFwiYXdzLWNkay1saWJcIjtcclxuaW1wb3J0IHsgR2l0SHViVHJpZ2dlciB9IGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtY29kZXBpcGVsaW5lLWFjdGlvbnNcIjtcclxuaW1wb3J0ICogYXMgbG9ncyBmcm9tIFwiYXdzLWNkay1saWIvYXdzLWxvZ3NcIjtcclxuaW1wb3J0IHsgTGFtYmRhU3RhZ2UgfSBmcm9tIFwiLi9sYW1iZGEtc3RhZ2VcIjtcclxuaW1wb3J0IHsgUHJvamVjdCB9IGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtY29kZWJ1aWxkXCI7XHJcbmltcG9ydCB7IENvZGVCdWlsZExvZ1JldGVudGlvbkFzcGVjdCB9IGZyb20gXCIuLi9hc3BlY3RcIjtcclxuaW1wb3J0IHtcclxuICBUYWJsZSxcclxuICBUYWJsZVByb3BzLFxyXG4gIEF0dHJpYnV0ZVR5cGUsXHJcbiAgUG9pbnRJblRpbWVSZWNvdmVyeVNwZWNpZmljYXRpb24sXHJcbn0gZnJvbSBcImF3cy1jZGstbGliL2F3cy1keW5hbW9kYlwiO1xyXG5cclxuLy9ra2trXHJcbmV4cG9ydCBjbGFzcyBNeVBpcGVsaW5lUHJvamVjdFN0YWNrbmV3IGV4dGVuZHMgU3RhY2sge1xyXG4gIGNvbnN0cnVjdG9yKHNjb3BlOiBDb25zdHJ1Y3QsIGlkOiBzdHJpbmcsIHByb3BzPzogU3RhY2tQcm9wcykge1xyXG4gICAgc3VwZXIoc2NvcGUsIGlkLCBwcm9wcyk7XHJcblxyXG4gICAgLy8gRGVmaW5lIHRoZSBzeW50aCBzdGVwXHJcblxyXG4gICAgY29uc3QgYnVpbGRBY3Rpb24gPSBuZXcgQ29kZUJ1aWxkU3RlcChcIlN5bnRoU3RlcFwiLCB7XHJcbiAgICAgIGlucHV0OiBDb2RlUGlwZWxpbmVTb3VyY2UuZ2l0SHViKFxyXG4gICAgICAgIFwiU3JlZXJhbmcxNS9teS1waXBlbGluZS1wcm9qZWN0XCIsXHJcbiAgICAgICAgXCJtYXN0ZXJcIixcclxuICAgICAgICB7XHJcbiAgICAgICAgICBhdXRoZW50aWNhdGlvbjogY2RrLlNlY3JldFZhbHVlLnBsYWluVGV4dChcclxuICAgICAgICAgICAgXCJnaHBfRzRyRU1jV0VGRFJGeXBqaVM2VFRQdWo1VWZVRklmMFNZMnU3XCIsXHJcbiAgICAgICAgICApLFxyXG4gICAgICAgICAgdHJpZ2dlcjogR2l0SHViVHJpZ2dlci5OT05FLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICksXHJcbiAgICAgIGluc3RhbGxDb21tYW5kczogW1wibm9kZSAtdlwiLCBcIm5wbSBpbnN0YWxsXCJdLFxyXG4gICAgICBjb21tYW5kczogW1xyXG4gICAgICAgIFwibnBtIHJ1biBidWlsZFwiLFxyXG4gICAgICAgIFwibnB4IGNkayBzeW50aFwiLFxyXG4gICAgICAgIFwibm9kZSAtdlwiLFxyXG4gICAgICAgIFwibnB4IHBsYXl3cmlnaHQgaW5zdGFsbFwiLFxyXG4gICAgICBdLFxyXG4gICAgICBsb2dnaW5nOiB7XHJcbiAgICAgICAgY2xvdWRXYXRjaDoge1xyXG4gICAgICAgICAgbG9nR3JvdXA6IG5ldyBsb2dzLkxvZ0dyb3VwKHRoaXMsIFwiQnVpbGRMb2dHcm91cFwiLCB7XHJcbiAgICAgICAgICAgIGxvZ0dyb3VwTmFtZTogXCJcIixcclxuICAgICAgICAgIH0pLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0sXHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBEZWZpbmUgdGhlIHBpcGVsaW5lXHJcbiAgICBjb25zdCBwaXBlbGluZSA9IG5ldyBDb2RlUGlwZWxpbmUodGhpcywgXCJQaXBlbGluZVwiLCB7XHJcbiAgICAgIHBpcGVsaW5lTmFtZTogXCJNeU5ld1BpcGVsaW5lOFwiLFxyXG4gICAgICBzeW50aDogYnVpbGRBY3Rpb24sXHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBBZGQgYXBwbGljYXRpb24gc3RhZ2VcclxuICAgIGNvbnN0IGxhbWJkYVN0YWdlID0gbmV3IExhbWJkYVN0YWdlKHRoaXMsIFwiTGFtYmRhRGVwbG95U3RhZ2VcIik7XHJcbiAgICBwaXBlbGluZS5hZGRTdGFnZShsYW1iZGFTdGFnZSk7XHJcblxyXG4gICAgbGV0IHRhYmxlUHJvcHM6IFRhYmxlUHJvcHMgPSB7XHJcbiAgICAgIHBhcnRpdGlvbktleTogeyBuYW1lOiBcImlkXCIsIHR5cGU6IEF0dHJpYnV0ZVR5cGUuU1RSSU5HIH0sXHJcbiAgICAgIHRhYmxlTmFtZTogXCJNeUR5bmFtb0RCVGFibGVcIixcclxuICAgIH07XHJcblxyXG4gICAgKHRhYmxlUHJvcHMucG9pbnRJblRpbWVSZWNvdmVyeVNwZWNpZmljYXRpb24gYXMgUG9pbnRJblRpbWVSZWNvdmVyeVNwZWNpZmljYXRpb24pID1cclxuICAgICAgdGFibGVQcm9wcy5wb2ludEluVGltZVJlY292ZXJ5U3BlY2lmaWNhdGlvbiA/PyB7XHJcbiAgICAgICAgcG9pbnRJblRpbWVSZWNvdmVyeUVuYWJsZWQ6IHRydWUsXHJcbiAgICAgIH07XHJcblxyXG4gICAgY29uc3QgdGFibGUgPSBuZXcgVGFibGUodGhpcywgXCJNeVRhYmxlXCIsIHRhYmxlUHJvcHMpO1xyXG5cclxuICAgIC8vIEFwcGx5IGxvZyByZXRlbnRpb24gYXNwZWN0XHJcbiAgICBBc3BlY3RzLm9mKHRoaXMpLmFkZChcclxuICAgICAgbmV3IENvZGVCdWlsZExvZ1JldGVudGlvbkFzcGVjdChsb2dzLlJldGVudGlvbkRheXMuRklWRV9ZRUFSUyksXHJcbiAgICApO1xyXG4gIH1cclxufVxyXG4iXX0=