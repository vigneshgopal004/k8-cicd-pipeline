pipeline {
  agent any

  parameters {
    choice(
      name: 'SERVICE',
      choices: ['frontend', 'backend'],
      description: 'Select service to deploy'
    )
  }

  environment {
    REGISTRY = "vignesh407"
    IMAGE_TAG = "${BUILD_NUMBER}"
  }

  stages {

    stage('Set Service Variables') {
      steps {
        script {
          if (params.SERVICE == 'frontend') {
            env.IMAGE_NAME = "${REGISTRY}/frontend-app"
            env.DOCKER_CONTEXT = "./frontend"
            env.HELM_CHART = "frontend/helm/frontend"
            env.NAMESPACE = "frontend-prod"
            env.RELEASE = "frontend-prod"
          }

          if (params.SERVICE == 'backend') {
            env.IMAGE_NAME = "${REGISTRY}/order-service"
            env.DOCKER_CONTEXT = "./backend"
            env.HELM_CHART = "backend/helm/order-service"
            env.NAMESPACE = "order-prod"
            env.RELEASE = "order-prod"
          }
        }
      }
    }

    stage('Docker Build') {
      steps {
        sh """
          docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ${DOCKER_CONTEXT}
        """
      }
    }

    stage('Docker Push') {
      steps {
        withCredentials([usernamePassword(
          credentialsId: 'dockerhub_ID',
          usernameVariable: 'DOCKER_USER',
          passwordVariable: 'DOCKER_PASS'
        )]) {
          sh """
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push ${IMAGE_NAME}:${IMAGE_TAG}
          """
        }
      }
    }

    stage('Helm Deploy') {
      steps {
        sh """
          helm upgrade --install ${RELEASE} ${HELM_CHART} \
          --set image.repository=${IMAGE_NAME} \
          --set image.tag=${IMAGE_TAG} \
          -n ${NAMESPACE} --create-namespace
        """
      }
    }
  }
}
